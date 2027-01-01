# Subscriptions

> Change an existing subscription with vatly.subscription(localRecord).

Change an existing subscription with `vatly.subscription(localRecord)`. Load and
authorize the record from your [repository](/packages/fluent-js/coreconcepts); wire that repository
into `Vatly` so swap, resume, and sync can save changes.

When you only have the id, call `vatly.subscription(id)`. Every API call works the
same. Swap, resume and sync save the API's answer when the subscription is stored
and then `model()` returns it; until then, or while it is not stored, `model()`
returns null and `state()` throws `IncompleteInformationError`. Authorize the id
before acting on it.

## Change plan or quantity

```ts
import type { LocalSubscription, Vatly } from '@getvatly/fluent';

export async function schedulePlan(vatly: Vatly, local: LocalSubscription, planId: string) {
  return vatly.subscription(local).swap(planId, { quantity: 2 });
}

export async function changeAndInvoice(vatly: Vatly, local: LocalSubscription, planId: string) {
  return vatly.subscription(local).swapAndInvoice(planId, { quantity: 2 });
}

export async function changeWithoutCharge(vatly: Vatly, local: LocalSubscription, planId: string) {
  return vatly.subscription(local).swapWithoutCharge(planId);
}
```

Choose one action:

<table>
<thead>
  <tr>
    <th>
      Method
    </th>
    
    <th>
      Options sent to the API
    </th>
  </tr>
</thead>

<tbody>
  <tr>
    <td>
      <code>
        swap(planId, body?, requestOptions?)
      </code>
    </td>
    
    <td>
      Your update options; without <code>
        applyImmediately
      </code>
      
      , changes are scheduled.
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        swapAndInvoice(...)
      </code>
    </td>
    
    <td>
      Forces <code>
        applyImmediately: true
      </code>
      
      , <code>
        invoiceImmediately: true
      </code>
      
      .
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        swapWithoutCharge(...)
      </code>
    </td>
    
    <td>
      Forces <code>
        applyImmediately: true
      </code>
      
      , <code>
        prorationCharge: false
      </code>
      
      .
    </td>
  </tr>
</tbody>
</table>

`swapAndInvoice()` does not return the proration order. It is created and charged
asynchronously, typically within 15 to 30 minutes: Vatly waits briefly so that
other charges for the same customer made around the same time are combined into
one order and one payment instead of several. Follow the `order.paid` webhook
(or `order.payment_failed`); its order line has `relatedResources.subscriptionId`
set to the subscription. In test mode, settle or decline its pending payment with
`vatly.testHelpers().simulateOrderPayment()` (see [Testing](/packages/fluent-js/testing)).

Local plan and quantity follow the API response. A scheduled swap leaves the
current plan unchanged. `scheduledUpdate()` fetches the pending change;
`hasScheduledUpdate()` checks whether one exists. See the API reference below
for proration rules.

## Cancel and resume

```ts
import type { LocalSubscription, Vatly } from '@getvatly/fluent';

export async function cancelNow(vatly: Vatly, local: LocalSubscription, operationId: string) {
  await vatly.subscription(local).cancel({
    immediately: true,
    idempotencyKey: `cancel:${operationId}`,
  });
}

export async function resume(vatly: Vatly, local: LocalSubscription) {
  const handle = await vatly.subscription(local).resume();
  return handle.model();
}
```

`cancel()` ends the subscription at the end of the current billing period, so the
customer keeps access until then; `{ immediately: true }` ends it now.
Cancellation waits for [webhooks](/packages/fluent-js/webhooks) to set local `endsAt`. Resume clears
it after the API succeeds. `cancellationReason()` fetches the remote reason.

`model()` returns the local record. `sync()` fetches and saves the API resource.
`state()` derives `active`, `valid`, `recurring`, `cancelled`, `onGracePeriod`, and
`ended` from `endsAt`. Check Vatly's `status` separately for states such as paused.

### When access ends

`endsAt` is `endedAt` once the subscription has ended. While it is canceled but
still paid for (`status: "on_grace_period"`), `endsAt` is the end of the paid
period: `renewedUntil`, else `nextRenewalAt`. It is null while the subscription is
not canceled. `canceledAt` is when the cancellation was requested, never the
access deadline. `subscriptionEndsAt(subscription)` applies the same rule to any
subscription resource. A canceled subscription without `endedAt` ends at
`canceledAt`.

`renewedUntil` is the end of the last paid billing period. Vatly sets it when a
subscription starts without a trial and moves it with each paid renewal. It is
null during a trial, and after an immediate change of interval or billing date
until the next paid renewal; `endsAt` then uses `nextRenewalAt`. If a renewal
payment is still pending when the customer cancels, `endsAt` can be earlier
than the end Vatly uses; `sync()` corrects it, so call it when a
`subscription.updated` arrives for a subscription in `on_grace_period`. Check
Vatly's `status` (`on_grace_period`) when that difference matters.

## Update billing details

```ts
import type { LocalSubscription, Vatly } from '@getvatly/fluent';

export async function billingUpdateUrl(vatly: Vatly, local: LocalSubscription) {
  return vatly.subscription(local).updateBilling({
    redirectUrlSuccess: 'https://app.example.com/billing/updated',
    redirectUrlCanceled: 'https://app.example.com/billing/canceled',
  });
}
```

Redirect to the returned URL; do not log or persist it. This hosted flow updates
billing details, rather than writing address fields directly. Both redirects are
required here or in [configuration](/packages/fluent-js/configuration). Process
`subscription.billing_updated` to update local payment details.

For all options, eligibility, and fields, see the
[Subscriptions API reference](https://docs.vatly.com/api-reference/subscriptions).
