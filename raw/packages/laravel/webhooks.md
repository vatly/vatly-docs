# Webhooks

> Vatly sends webhooks to notify your application of events like subscription starts, cancellations, and payment updates.

Vatly sends webhooks to notify your application of events like subscription starts, cancellations, and payment updates. Vatly Laravel handles webhook verification, storage, and event dispatching automatically.

## Endpoint

The package registers a webhook endpoint at:

```text
POST /webhooks/vatly
```

Configure this URL in your Vatly dashboard. Make sure to set your `VATLY_WEBHOOK_SECRET` in `.env`.

Webhooks are refused until a secret is configured: while `VATLY_WEBHOOK_SECRET` is empty or unset, the endpoint answers `503 webhook_secret_not_configured` and processes nothing, and Vatly retries the delivery once the secret is set.

The same goes for the API key. While `VATLY_KEY` is empty or unset, the endpoint answers `503 api_key_not_configured`; while it is not a valid Vatly key (it must start with `test_` or `live_`), it answers `503 api_key_invalid`. Each refusal logs which setting to fix, without the key itself. Pages that do not call Vatly keep working without a key.

### Disabling the route

The route is registered by default. To stop the package from registering it, for example when Vatly is installed but not your active billing provider, or when you register the route yourself, call `Vatly::ignoreRoutes()` in the `register` method of your `AppServiceProvider`:

```php
use Vatly\Laravel\Facades\Vatly;

public function register(): void
{
    Vatly::ignoreRoutes();
}
```

To register it yourself, point a route at `Vatly\Laravel\Http\Controllers\VatlyInboundWebhookController`.

## CSRF protection

Exclude the webhook route from CSRF verification. In Laravel 11+, this is typically done in `bootstrap/app.php`:

```php
->withMiddleware(function (Middleware $middleware) {
    $middleware->validateCsrfTokens(except: [
        'webhooks/vatly',
    ]);
})
```

## Events

When a webhook is received, the driver's `LaravelEventDispatcher` forwards the typed domain events straight onto Laravel's event bus, so you listen for the DTO classes directly. The webhook event DTOs live in `vatly-api-php` under the `Vatly\API\Webhooks\Events\` namespace (so a payload change is a single api-php release); the exceptions are `SubscriptionWasCreatedFromWebhook` and `OrderWasCreatedFromWebhook`, internal fluent signals under `Vatly\Fluent\Events\`:

<table>
<thead>
  <tr>
    <th>
      Event (<code>
        Vatly\API\Webhooks\Events\…
      </code>
      
      )
    </th>
    
    <th>
      Dispatched when
    </th>
  </tr>
</thead>

<tbody>
  <tr>
    <td>
      <code>
        SubscriptionStarted
      </code>
    </td>
    
    <td>
      A <code>
        subscription.started
      </code>
      
       webhook is received
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        SubscriptionBillingUpdated
      </code>
    </td>
    
    <td>
      A <code>
        subscription.billing_updated
      </code>
      
       webhook is received — the stored mandate is refreshed
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        SubscriptionUpdated
      </code>
    </td>
    
    <td>
      A <code>
        subscription.updated
      </code>
      
       webhook is received — an immediate plan/price/interval/quantity change; the local <code>
        plan_id
      </code>
      
       / <code>
        name
      </code>
      
       / <code>
        quantity
      </code>
      
       are refreshed
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        SubscriptionUpdateScheduled
      </code>
    </td>
    
    <td>
      A <code>
        subscription.update_scheduled
      </code>
      
       webhook is received — a change scheduled for the next cycle; dispatched only (no local change), target values in <code>
        scheduledUpdate
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        SubscriptionResumed
      </code>
    </td>
    
    <td>
      A <code>
        subscription.resumed
      </code>
      
       webhook is received — the stored end date is cleared
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        SubscriptionCanceledImmediately
      </code>
    </td>
    
    <td>
      A <code>
        subscription.canceled_immediately
      </code>
      
       webhook is received — the local subscription's <code>
        ends_at
      </code>
      
       is stamped
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        SubscriptionCanceledForNonpayment
      </code>
    </td>
    
    <td>
      A <code>
        subscription.canceled_for_nonpayment
      </code>
      
       webhook is received — a <strong>
        hard cancellation
      </strong>
      
       after payment recovery for a failed renewal is exhausted. Handled exactly like <code>
        subscription.canceled_immediately
      </code>
      
       (the local subscription's <code>
        ends_at
      </code>
      
       is stamped), and additionally carries <code>
        cancellationReason: payment_failure
      </code>
      
       (<code>
        customerId
      </code>
      
      , <code>
        subscriptionId
      </code>
      
      , <code>
        endsAt
      </code>
      
      )
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        SubscriptionCanceledWithGracePeriod
      </code>
    </td>
    
    <td>
      A <code>
        subscription.canceled_with_grace_period
      </code>
      
       webhook is received
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        SubscriptionCancellationGracePeriodCompleted
      </code>
    </td>
    
    <td>
      A <code>
        subscription.cancellation_grace_period_completed
      </code>
      
       webhook is received — the grace period stamped by the cancellation has now elapsed (carries <code>
        customerId
      </code>
      
      , <code>
        subscriptionId
      </code>
      
      , <code>
        endsAt
      </code>
      
      )
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        OrderPaid
      </code>
    </td>
    
    <td>
      An <code>
        order.paid
      </code>
      
       webhook is received (enriched with the full tax breakdown)
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        OrderCanceled
      </code>
    </td>
    
    <td>
      An <code>
        order.canceled
      </code>
      
       webhook is received. The local order status is mirrored to <code>
        canceled
      </code>
      
       and its <code>
        cancellation_reason
      </code>
      
       is stored (<code>
        payment_failure
      </code>
      
       when payment recovery for the unpaid order was exhausted, otherwise left <code>
        null
      </code>
      
      )
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        OrderPaymentFailed
      </code>
    </td>
    
    <td>
      An <code>
        order.payment_failed
      </code>
      
       webhook is received — typically the start of dunning (enriched with the full tax breakdown)
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        OrderChargebackReceived
      </code>
      
       / <code>
        OrderChargebackReversed
      </code>
    </td>
    
    <td>
      An <code>
        order.chargeback_received
      </code>
      
       / <code>
        order.chargeback_reversed
      </code>
      
       webhook is received — enriched with <code>
        customerId
      </code>
      
      , dispute <code>
        status
      </code>
      
      , totals and <code>
        taxSummary
      </code>
      
      ; persisted to <code>
        vatly_chargebacks
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        RefundCompleted
      </code>
      
       / <code>
        RefundFailed
      </code>
      
       / <code>
        RefundCanceled
      </code>
    </td>
    
    <td>
      A <code>
        refund.completed
      </code>
      
       / <code>
        refund.failed
      </code>
      
       / <code>
        refund.canceled
      </code>
      
       webhook is received — each carries the full <code>
        taxSummary
      </code>
      
       and the refund's <code>
        metadata
      </code>
      
      ; persisted to <code>
        vatly_refunds
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        CheckoutPaid
      </code>
    </td>
    
    <td>
      A <code>
        checkout.paid
      </code>
      
       webhook is received — the hosted checkout was paid (carries <code>
        checkoutId
      </code>
      
      , nullable <code>
        customerId
      </code>
      
       / <code>
        orderId
      </code>
      
      , <code>
        status
      </code>
      
      , <code>
        metadata
      </code>
      
      ). Webhooks are delivered and retried independently, so it can arrive before or after <code>
        OrderPaid
      </code>
      
      , and after an older <code>
        CheckoutCanceled
      </code>
      
       / <code>
        CheckoutExpired
      </code>
      
       for the same checkout; let the paid checkout win
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        CheckoutFailed
      </code>
    </td>
    
    <td>
      A <code>
        checkout.failed
      </code>
      
       webhook is received. Legacy: Vatly no longer creates it for payment attempts since the rollout on 7 December 2026, because a failed payment returns the buyer to the same checkout to try another method. An older event can still arrive as a retry, so keep any existing listener.
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        CheckoutCanceled
      </code>
    </td>
    
    <td>
      A <code>
        checkout.canceled
      </code>
      
       webhook is received — the customer canceled the hosted checkout with its own cancel button, so the checkout ended unpaid (cart-abandonment hook). A cancel on the payment provider's page does not end the checkout and sends nothing; events created before the rollout on 7 December 2026 were also sent for that.
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        CheckoutExpired
      </code>
    </td>
    
    <td>
      A <code>
        checkout.expired
      </code>
      
       webhook is received — the hosted checkout expired unpaid, so the checkout ended (cart-abandonment hook). Events created before the rollout on 7 December 2026 were also sent when a single payment attempt expired.
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        WebhookSetupReceived
      </code>
    </td>
    
    <td>
      A <code>
        webhook.setup
      </code>
      
       verification call is received — Vatly confirms a newly registered (or re-pointed) endpoint is reachable. There's no resource to enrich and no local row to touch; just acknowledge with a <code>
        2xx
      </code>
      
      . Carries only the webhook envelope (<code>
        eventName
      </code>
      
       / <code>
        object
      </code>
      
      )
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        OneOffProductUpdateSubmitted
      </code>
      
       / <code>
        OneOffProductUpdateApproved
      </code>
      
       / <code>
        OneOffProductUpdateRejected
      </code>
      
       / <code>
        OneOffProductArchived
      </code>
      
       / <code>
        OneOffProductUnarchived
      </code>
    </td>
    
    <td>
      The <code>
        one_off_product.*
      </code>
      
       product-moderation events — see <a href="#product-moderation-events">
        Product moderation events
      </a>
      
       below
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        SubscriptionPlanUpdateSubmitted
      </code>
      
       / <code>
        SubscriptionPlanUpdateApproved
      </code>
      
       / <code>
        SubscriptionPlanUpdateRejected
      </code>
      
       / <code>
        SubscriptionPlanArchived
      </code>
      
       / <code>
        SubscriptionPlanUnarchived
      </code>
    </td>
    
    <td>
      The <code>
        subscription_plan.*
      </code>
      
       product-moderation events — see <a href="#product-moderation-events">
        Product moderation events
      </a>
      
       below
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        UnsupportedWebhookReceived
      </code>
    </td>
    
    <td>
      A webhook arrives that has no typed mapping (carries the raw <code>
        eventName
      </code>
      
       / <code>
        object
      </code>
      
      )
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        SubscriptionWasCreatedFromWebhook
      </code>
      
       (in <code>
        Vatly\Fluent\Events\
      </code>
      
      )
    </td>
    
    <td>
      A new local <code>
        Subscription
      </code>
      
       row was just created from a <code>
        subscription.started
      </code>
      
       webhook (application-level event; carries the stored <code>
        $subscription
      </code>
      
      )
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        OrderWasCreatedFromWebhook
      </code>
      
       (in <code>
        Vatly\Fluent\Events\
      </code>
      
      )
    </td>
    
    <td>
      The order analogue of <code>
        SubscriptionWasCreatedFromWebhook
      </code>
      
      : a new local <code>
        Order
      </code>
      
       row was just created from an <code>
        order.paid
      </code>
      
       webhook (fires once on a brand-new order; carries the stored <code>
        $order
      </code>
      
      ). A clean hook for receipts / fulfillment
    </td>
  </tr>
</tbody>
</table>

**Money fields.** On the order and refund events (`OrderPaid`, `OrderPaymentFailed`, `RefundCompleted` / `RefundFailed` / `RefundCanceled`), `total` and `subtotal` are non-null `Vatly\API\Types\Money` value objects (a decimal-string `value` plus a `currency`); read the currency via `$event->total->currency` and minor units via `$event->total->toMinorUnits()`. These events no longer carry a standalone `currency` field. The chargeback events (`OrderChargebackReceived` / `OrderChargebackReversed`) carry nullable `?Money` `total` / `subtotal` and **keep** their standalone `currency` field.

Exactly one of the webhook events above is dispatched per incoming webhook (`UnsupportedWebhookReceived` is the fallback for unmapped events). `SubscriptionWasCreatedFromWebhook` and `OrderWasCreatedFromWebhook` fire additionally, from the subscription- and order-sync reactions, only when a brand-new local row is created.

## Product moderation events

Vatly emits ten product events for the one-off-product and subscription-plan approval workflow (the "Manage Products" surface). Each is a typed event under `Vatly\API\Webhooks\Events\`, hydrated straight from the fat webhook payload — its `object` is the full `OneOffProduct` / `SubscriptionPlan` resource, carrying `pendingUpdates` (the proposed changes) and `updateStatus` (`pending` while an edit awaits approval, back to `null` once it's approved or rejected):

<table>
<thead>
  <tr>
    <th>
      Event
    </th>
    
    <th>
      <code>
        eventName
      </code>
    </th>
    
    <th>
      Meaning
    </th>
  </tr>
</thead>

<tbody>
  <tr>
    <td>
      <code>
        OneOffProductUpdateSubmitted
      </code>
    </td>
    
    <td>
      <code>
        one_off_product.update_submitted
      </code>
    </td>
    
    <td>
      An edit to a one-off product was submitted for approval — <code>
        pendingUpdates
      </code>
      
       holds the proposed values, <code>
        updateStatus: pending
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        OneOffProductUpdateApproved
      </code>
    </td>
    
    <td>
      <code>
        one_off_product.update_approved
      </code>
    </td>
    
    <td>
      A submitted edit was approved and applied — <code>
        pendingUpdates: null
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        OneOffProductUpdateRejected
      </code>
    </td>
    
    <td>
      <code>
        one_off_product.update_rejected
      </code>
    </td>
    
    <td>
      A submitted edit was rejected — the product is unchanged, <code>
        pendingUpdates: null
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        OneOffProductArchived
      </code>
    </td>
    
    <td>
      <code>
        one_off_product.archived
      </code>
    </td>
    
    <td>
      A one-off product was archived (<code>
        archivedAt
      </code>
      
       set)
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        OneOffProductUnarchived
      </code>
    </td>
    
    <td>
      <code>
        one_off_product.unarchived
      </code>
    </td>
    
    <td>
      A previously archived one-off product was restored
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        SubscriptionPlanUpdateSubmitted
      </code>
    </td>
    
    <td>
      <code>
        subscription_plan.update_submitted
      </code>
    </td>
    
    <td>
      An edit to a subscription plan was submitted for approval
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        SubscriptionPlanUpdateApproved
      </code>
    </td>
    
    <td>
      <code>
        subscription_plan.update_approved
      </code>
    </td>
    
    <td>
      A submitted plan edit was approved and applied
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        SubscriptionPlanUpdateRejected
      </code>
    </td>
    
    <td>
      <code>
        subscription_plan.update_rejected
      </code>
    </td>
    
    <td>
      A submitted plan edit was rejected
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        SubscriptionPlanArchived
      </code>
    </td>
    
    <td>
      <code>
        subscription_plan.archived
      </code>
    </td>
    
    <td>
      A subscription plan was archived
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        SubscriptionPlanUnarchived
      </code>
    </td>
    
    <td>
      <code>
        subscription_plan.unarchived
      </code>
    </td>
    
    <td>
      A previously archived subscription plan was restored
    </td>
  </tr>
</tbody>
</table>

These are product-management signals, not billing events: they carry no customer and there is no local row for the package to keep in sync, so **no built-in reaction touches them**. They are still fully received — signature-verified, recorded in `vatly_webhook_calls` (with `entity_type` `one_off_product` / `subscription_plan` and `vatly_customer_id` `null`), and dispatched onto the event bus — so you can drive your own cache-busting or product-mirroring off them.

Each one-off-product event exposes `$event->oneOffProductId`, `$event->testmode`, and the hydrated `$event->oneOffProduct` (a `Vatly\API\Resources\OneOffProduct`); each subscription-plan event exposes `$event->subscriptionPlanId`, `$event->testmode`, and `$event->subscriptionPlan` (a `Vatly\API\Resources\SubscriptionPlan`).

```php
use Illuminate\Support\Facades\Event;
use Vatly\API\Webhooks\Events\SubscriptionPlanUpdateApproved;

Event::listen(SubscriptionPlanUpdateApproved::class, function (SubscriptionPlanUpdateApproved $event) {
    // $event->subscriptionPlanId              // e.g. "subscription_plan_7Hd9Kf2Lm"
    // $event->subscriptionPlan->pendingUpdates // null once approved
    // Bust your local plan cache, re-pull your products, etc.
});
```

## Built-in reactions

Before the event is dispatched, the package keeps your local tables in sync automatically via fluent's standard webhook *reactions*. These are wired by `WebhookProcessorFactory` inside the `Vatly` composition root — no registration needed on your side. They live under `Vatly\Fluent\Webhooks\Reactions\`:

- **SyncSubscriptionOnStarted** -- On `SubscriptionStarted`, creates (or updates) the local `Subscription` row, then dispatches `SubscriptionWasCreatedFromWebhook` for newly-created rows.
- **CancelSubscriptionOnCanceled** -- On `SubscriptionCanceledImmediately` / `SubscriptionCanceledForNonpayment` / `SubscriptionCanceledWithGracePeriod`, sets the local subscription's `ends_at` **and** stores its `cancellation_reason` (`merchant_request` / `payment_failure` / `customer_request`). The nonpayment case (a hard cancellation after payment recovery is exhausted) ends the subscription just like an immediate cancellation. Read the persisted reason off the model (`$subscription->cancellation_reason`), or `$event->cancellationReason` on the dispatched event, to branch your own dunning/win-back UI off it.
- **StoreOrderOnPaid** -- On `OrderPaid`, stores (or updates) the local `Order` row, then dispatches `OrderWasCreatedFromWebhook` for newly-created rows.
- **StoreOrderOnPaymentFailed** -- On `OrderPaymentFailed`, stores (or updates) the local `Order` row, mirroring the upstream order status verbatim.
- **EndSubscriptionOnGracePeriodCompleted** -- On `SubscriptionCancellationGracePeriodCompleted`, stamps the actual `ends_at` onto the local subscription. Usually an idempotent re-write of what `CancelSubscriptionOnCanceled` already stored, but it self-heals a missed/out-of-order `subscription.canceled_with_grace_period` webhook (which would otherwise leave `ends_at` null and the subscription looking active forever) and corrects any drift between the scheduled and actual end.

The checkout events (`CheckoutPaid` / `CheckoutFailed` / `CheckoutCanceled` / `CheckoutExpired`) ship no built-in reaction — they touch no local table. The checkout payloads carry the full Checkout resource (so they're dispatched without an enrichment GET), and there is no local checkout entity to keep in sync. Listen for them directly to drive receipt or cart-abandonment UI or to flip your own application-level state: `CheckoutPaid` for the paid checkout, `CheckoutCanceled` / `CheckoutExpired` for a checkout that ended unpaid. You don't need a retry flow: Vatly lets the buyer try another payment method in the same checkout and sends no checkout event for an unsuccessful attempt. `CheckoutFailed` only arrives for events created before the rollout on 7 December 2026. See [When a payment attempt does not succeed](https://docs.vatly.com/guides/webhooks#when-a-payment-attempt-does-not-succeed). `SubscriptionCancellationGracePeriodCompleted` is likewise dispatched (on top of the reaction above) for consumers that want to flip their own application-level "fully ended" status.

## Custom listeners

Listen for the events in your `EventServiceProvider` or using the `Event` facade:

```php
use Illuminate\Support\Facades\Event;
use Vatly\API\Webhooks\Events\SubscriptionStarted;

Event::listen(SubscriptionStarted::class, function (SubscriptionStarted $event) {
    // $event->customerId
    // $event->subscriptionId
    // $event->planId
    // $event->type
    // $event->name
    // $event->quantity

    // Send welcome email, provision features, etc.
});
```

Order events (`OrderPaid` / `OrderPaymentFailed`) carry the full, API-enriched order — including the tax breakdown — so you can materialize an invoice without a follow-up API call:

```php
use Illuminate\Support\Facades\Event;
use Vatly\API\Webhooks\Events\OrderPaid;

Event::listen(OrderPaid::class, function (OrderPaid $event) {
    // $event->orderId
    // $event->customerId
    // $event->status
    // $event->total              // Vatly\API\Types\Money
    // $event->subtotal           // Vatly\API\Types\Money
    // $event->total->currency    // e.g. "EUR"
    // $event->total->value       // decimal string, e.g. "99.00"
    // $event->total->toMinorUnits() // minor units: 9900 for €99.00, 1234 for ¥1234
    // $event->taxSummary
    // $event->invoiceNumber
    // $event->paymentMethod
    // $event->metadata
});
```

## Webhook call storage

Every webhook is recorded in the `vatly_webhook_calls` table with:

- `vatly_id` -- The webhook event ID (unique)
- `resource` -- The wrapper resource type (always `webhook_event`)
- `event_name` -- The webhook event type (e.g., `subscription.started`)
- `entity_type` -- The resource type the event relates to (e.g., `subscription`)
- `entity_id` -- The Vatly resource ID the event relates to
- `testmode` -- Whether the event was raised against a testmode entity
- `vatly_created_at` -- When the webhook event was created at Vatly
- `vatly_customer_id` -- The associated customer ID, when present
- `object` -- The resource payload at the time of the event (JSON), with the customer's personal details (`customerDetails`, `billingAddress`, `shippingAddress`, `mandate`) redacted

A redelivery of the same event replaces its row and is processed again, so an event whose processing failed (for example because a listener threw) is applied when Vatly retries it.

## Pruning stored webhook calls

The package deletes rows older than 30 days, daily, through Laravel's scheduler (`model:prune` for `VatlyWebhookCall`). This needs the scheduler to run, which it does in a standard Laravel deployment (`php artisan schedule:run` every minute).

Change the window with `VATLY_WEBHOOK_CALLS_RETENTION_DAYS`, or set it to `0` to keep every row:

```dotenv
VATLY_WEBHOOK_CALLS_RETENTION_DAYS=14
```

Rows are pruned by their local `created_at` (when the row was stored), not `vatly_created_at`. To prune now:

```bash
php artisan model:prune --model="Vatly\Laravel\Models\VatlyWebhookCall"
```

`Vatly::cleanUp()` and `VatlyWebhookCall::cleanUp(daysToRetain: 30)` still work and delete rows older than the given number of days (7 by default).

The rows are an audit trail, not an idempotency guard, so pruning is safe.
