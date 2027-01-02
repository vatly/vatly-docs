# Webhooks

> Record payments and subscription changes from signed webhooks, not checkout redirects.

Record payments and subscription changes from signed webhooks, not checkout
redirects. Pass a configured `Vatly` to this Fetch handler, or export the returned
function as a Next.js Route Handler's `POST`:

```ts
import { VatlyInvalidSignatureError } from '@getvatly/sdk';
import { Vatly } from '@getvatly/fluent';

export function webhookRoute(vatly: Vatly) {
  return async function POST(request: Request): Promise<Response> {
    try {
      const processed = await vatly.webhookProcessor().handleRequest(request);
      return new Response(null, { status: processed ? 201 : 200 });
    } catch (error) {
      // No secret configured yet: answer 503 so Vatly retries once it is set.
      if (error instanceof Error && error.name === 'VatlyWebhookSecretNotConfiguredError') {
        return new Response('Webhook secret not configured', { status: 503 });
      }
      if (error instanceof VatlyInvalidSignatureError) {
        return new Response('Invalid signature', { status: 400 });
      }
      // Failed storage/reactions must be retried; do not acknowledge success.
      return new Response('Webhook processing failed', { status: 500 });
    }
  };
}
```

Set `webhookSecret`, `webhookCalls`, and the repositories you want updated in
[configuration](/packages/fluent-js/configuration). This route needs no browser session; signatures
authenticate deliveries. Pass the original unread request, not reserialized JSON.
For raw bytes, use `processor.handle(rawBody, signatureHeader)`.

A missing, empty or blank `webhookSecret` refuses every delivery before anything
is stored. From `@getvatly/sdk` 1.0 it throws `VatlyWebhookSecretNotConfiguredError`,
a subclass of `VatlyInvalidSignatureError`, so check it first as above; earlier SDKs
report it as an invalid signature.

The SDK checks `Vatly-Signature` HMAC and timestamp before touching storage.
Keep timestamp checks enabled. To rotate secrets, set `webhookSecret` to an array
of accepted secrets.

A webhook for the other mode than your API key, such as a test-mode event while
the key is live, is refused before anything is stored. `handle()` then throws a
`WebhookModeMismatchError`, which extends `VatlyInvalidSignatureError`.

## Idempotency and one transaction

Implement `WebhookCalls.process(event, work, retained)` in one transaction shared by all
[storage drivers](/packages/fluent-js/coreconcepts#webhook-storage):

1. Lock or claim the signed `event.id`. If already committed, return false.
2. Retain `retained`, including unknown events. It is the verified envelope with
every string in the object's `customerDetails`, `billingAddress`,
`shippingAddress` and `mandate`, and a customer object's own `email` and
`name`, replaced by `"[redacted]"`, as fluent-php does,
so those names, emails, addresses, tax IDs and payment details stay out of the
log. It still holds your own `metadata` and signed links such as
`links.customerInvoice`, which opens the invoice for 72 hours; keep personal
data out of metadata and restrict access to the log. Never store `event`
itself; reactions and dispatch already receive the unredacted data.
3. Await `work()` to run reactions and dispatch.
4. Mark the ID processed and commit resource changes, bindings, audit, and outbox
together. Return true. Roll back everything on failure.

Delete retained calls after your retention period, for example with a daily job
that removes rows older than 30 days; keep the processed `event.id`s at least as
long as Vatly can redeliver. `redactWebhookEvent(event)` builds the same copy if
you log events elsewhere.

Never commit the deduplication row before the work; a failure would lose the retry.
Use signed `event.id`, not the unsigned `Vatly-Event-Id` header. Scope keys and rows
by tenant, storefront, and mode. Timestamp checks alone do not deduplicate.

Write to an outbox in `events.dispatch`. Send email and make network calls from a
worker after commit. Deliveries can arrive out of order; reconcile conflicting
snapshots with the API.

## A complete Postgres driver

`Wiring` is fixed per `Vatly` instance, so drivers find the open transaction
through `AsyncLocalStorage` instead of a shared variable. This sketch uses
[`pg`](https://node-postgres.com); any database with transactions works the same.

```sql
create table vatly_webhook_calls (
  event_id text primary key,
  event_name text not null,
  payload jsonb not null,           -- the redacted copy
  processed_at timestamptz,
  received_at timestamptz not null default now()
);
create table vatly_subscriptions (
  id text primary key,
  host_customer_id text,
  data jsonb not null
);
```

```ts
import { AsyncLocalStorage } from 'node:async_hooks';
import type { Pool, PoolClient } from 'pg';
import type { LocalSubscription, Repository, WebhookCalls } from '@getvatly/fluent';

const tx = new AsyncLocalStorage<PoolClient>();

export function db(pool: Pool) {
  // Inside processing, use the webhook's transaction; elsewhere, the pool.
  const q = () => tx.getStore() ?? pool;

  const webhookCalls: WebhookCalls = {
    async process(event, work, retained) {
      const client = await pool.connect();
      let failed = false;
      try {
        await client.query('begin');
        // Claim the signed id; a committed row means the event is already done.
        const claim = await client.query(
          `insert into vatly_webhook_calls (event_id, event_name, payload)
           values ($1, $2, $3)
           on conflict (event_id) do update set event_id = excluded.event_id
           returning processed_at`,
          [event.id, event.eventName, retained],
        );
        if (claim.rows[0].processed_at) {
          await client.query('rollback');
          return false;
        }
        await tx.run(client, work);
        await client.query(
          'update vatly_webhook_calls set processed_at = now() where event_id = $1',
          [event.id],
        );
        await client.query('commit');
        return true;
      } catch (error) {
        failed = true;
        await client.query('rollback').catch(() => {});
        throw error; // Answer 500 so Vatly retries.
      } finally {
        client.release(failed); // Discard a connection that failed; it may be broken.
      }
    },
  };

  const subscriptions: Repository<LocalSubscription> = {
    async findByVatlyId(id) {
      const { rows } = await q().query('select data from vatly_subscriptions where id = $1', [id]);
      return rows[0]?.data ?? null;
    },
    async store(data) {
      await q().query(
        'insert into vatly_subscriptions (id, host_customer_id, data) values ($1, $2, $3)',
        [data.id, data.hostCustomerId, data],
      );
      return data;
    },
    async update(id, data) {
      // undefined fields are dropped by JSON; null clears a field.
      const { rows } = await q().query(
        'update vatly_subscriptions set data = data || $2::jsonb where id = $1 returning data',
        [id, JSON.stringify(data)],
      );
      return rows[0].data;
    },
  };

  return { webhookCalls, subscriptions };
}
```

Pass both into `new Vatly({ api, webhookSecret, ...db(pool) })`. The `on conflict`
row lock makes a concurrent delivery of the same event wait for the first to
commit or roll back, so the work runs once. Orders, refunds, chargebacks, bindings
and your outbox follow the `subscriptions` pattern: query through `q()`.

## What Fluent persists

<table>
<thead>
  <tr>
    <th>
      Event
    </th>
    
    <th>
      Built-in action when the repository is wired
    </th>
  </tr>
</thead>

<tbody>
  <tr>
    <td>
      <code>
        subscription.started
      </code>
    </td>
    
    <td>
      Create or update a local subscription; a new saved row emits <code>
        local.subscription_created
      </code>
      
      .
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        subscription.updated
      </code>
      
      , <code>
        subscription.billing_updated
      </code>
    </td>
    
    <td>
      Write the signed snapshot to an existing row, except the cancellation fields; otherwise skip.
    </td>
  </tr>
  
  <tr>
    <td>
      Cancellation events and grace-period completion
    </td>
    
    <td>
      Write the whole snapshot to an existing row, with <a href="/packages/fluent-js/subscriptions#when-access-ends">
        <code>
          endsAt
        </code>
      </a>
      
       derived from it; otherwise skip.
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        subscription.resumed
      </code>
    </td>
    
    <td>
      Write the snapshot to an existing row and clear <code>
        endsAt
      </code>
      
      .
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        order.paid
      </code>
      
      , <code>
        order.payment_failed
      </code>
    </td>
    
    <td>
      Create or update an order using the signed status, with order and line <code>
        discounts
      </code>
      
       stored as empty lists when the delivery omits them; a newly stored paid order emits <code>
        local.order_created
      </code>
      
      .
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        order.canceled
      </code>
    </td>
    
    <td>
      Update status and cancellation reason on an existing order; otherwise skip.
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        refund.completed
      </code>
      
      , <code>
        refund.failed
      </code>
      
      , <code>
        refund.canceled
      </code>
    </td>
    
    <td>
      Upsert a refund if <code>
        refunds
      </code>
      
       is wired, with <code>
        metadata
      </code>
      
       stored as null when the delivery omits it.
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        order.chargeback_received
      </code>
      
      , <code>
        order.chargeback_completed
      </code>
      
      , <code>
        order.chargeback_reversed
      </code>
    </td>
    
    <td>
      Upsert a chargeback if <code>
        chargebacks
      </code>
      
       is wired.
    </td>
  </tr>
  
  <tr>
    <td>
      Scheduled subscription updates, catalogue, checkout, <code>
        webhook.setup
      </code>
    </td>
    
    <td>
      Dispatch only; no built-in resource write.
    </td>
  </tr>
</tbody>
</table>

Deliveries can arrive late or be retried after newer ones. Only cancellation,
grace-completion and resume events write `endsAt`, `canceledAt`, `endedAt` and
`cancellationReason`; other snapshots leave them as stored. If a resume and a
cancellation still arrive in the wrong order, call `sync()` to take Vatly's
current state.

Reactions use the signed snapshot without an API GET. Missing repositories skip
writes, not dispatch. Null billing-event mandates leave the local mandate unchanged;
subscription `sync()` reconciles removal.

## Application events and extensions

```ts
import type { DomainEvent, EventDispatcher } from '@getvatly/fluent';

export function billingEvents(
  enqueueInCurrentTransaction: (event: DomainEvent) => Promise<void>,
): EventDispatcher {
  return { dispatch: event => enqueueInCurrentTransaction(event) };
}
```

Check `event.known` before switching on `eventName`. The union includes SDK
deliveries and the two local-created events above. Unknown signed events have
`known: false` and `object: unknown`; retain and dispatch them without built-in
writes. Types do not validate resource fields at runtime.

`additionalWebhookReactions` takes `{ supports(event), handle(event) }` objects.
They run after built-ins and before dispatch, in the same transaction. Throw to
roll back and allow retry.

For event fields, see [Webhook Events](https://docs.vatly.com/api-reference/webhook-events).
Register endpoints using [Webhook Endpoints](https://docs.vatly.com/api-reference/webhook-endpoints);
the [webhooks guide](https://docs.vatly.com/guides/webhooks) describes delivery and signatures.
