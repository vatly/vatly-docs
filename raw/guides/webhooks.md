# Webhooks

> In this guide, we will look at how to register and consume webhooks to integrate your app with Vatly.

## Registering webhooks

To register a new webhook, you need to have a URL in your app that Vatly can call. You can configure a new webhook from the Vatly dashboard under [Developers » Webhooks](https://my.vatly.com). Give your webhook a name, pick the [events](#event-types) you want to listen for, and add your URL.

You can also manage endpoints programmatically with the [Webhook Endpoints API](/api-reference/webhook-endpoints), handy for provisioning from CI / infrastructure-as-code or pointing an ephemeral preview environment at its own public URL. A storefront can register up to five endpoints per mode (test and live), each subscribing to its own set of events via `enabledEvents`, and you supply the signing secret when you register one.

Now, whenever something of interest happens in your app, a webhook is fired off by Vatly. In the next section, we'll look at how to consume webhooks.

<note>

For security reasons, your webhook URL needs to be HTTPS with a valid certificate and reachable from Vatly.

</note>

## Consuming webhooks

Each delivery is an HTTP `POST` whose body is a `webhook_event` object, the same shape returned by the [Get webhook event](/api-reference/webhook-events) endpoint. Check `eventName` to see what happened, and use `entityType` / `entityId` (or the embedded `object` snapshot) to act on the affected resource. The envelope also carries a `reason` field: always present, but `null` for every event except `subscription.updated`, where it says what triggered the change (see [Event types](#event-types)).

```json [Example delivery body]
{
  "id": "webhook_event_Qk8pRtSvWm2NjLhYcZaE",
  "resource": "webhook_event",
  "eventName": "order.paid",
  "reason": null,
  "entityType": "order",
  "entityId": "order_Hn5xWqVfKm8RjTgYbUcP",
  "testmode": false,
  "createdAt": "2024-01-15T10:30:00Z",
  "object": {
    "id": "order_Hn5xWqVfKm8RjTgYbUcP",
    "resource": "order",
    "testmode": false,
    "status": "paid",
    "total": { "value": "29.99", "currency": "EUR" },
    "subtotal": { "value": "24.79", "currency": "EUR" }
  },
  "links": {
    "self": {
      "href": "https://api.vatly.com/v1/webhook-events/webhook_event_Qk8pRtSvWm2NjLhYcZaE",
      "type": "application/json"
    }
  }
}
```

<note>

The body is the `webhook_event` object shown above (its fields are top-level; there is **no data wrapper**). For the full `WebhookDelivery` schema, see the [OpenAPI spec](https://docs.vatly.com/openapi.yaml).

</note>

Every request also carries two headers you should use:

<table>
<thead>
  <tr>
    <th>
      Header
    </th>
    
    <th>
      Purpose
    </th>
  </tr>
</thead>

<tbody>
  <tr>
    <td>
      <code>
        Vatly-Signature
      </code>
    </td>
    
    <td>
      Lets you verify the delivery really came from Vatly. See <a href="#verifying-signatures">
        Verifying signatures
      </a>
      
      .
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        Vatly-Event-Id
      </code>
    </td>
    
    <td>
      The event's ID, the same value as <code>
        id
      </code>
      
       in the body. It is <strong>
        stable across retries
      </strong>
      
      . The signature does not cover this header, so use it for logging and correlation only, and deduplicate on the <code>
        id
      </code>
      
       from the verified body.
    </td>
  </tr>
</tbody>
</table>

<note>

Respond with a `2xx` status as soon as you've stored the event, and do any heavy work asynchronously. The same event may arrive more than once, so deduplicate on the event's `id` from the verified body. See [Delivery and retries](#delivery-and-retries) for how failed deliveries are handled.

</note>

## Delivery and retries

A delivery counts as **successful** only when your endpoint returns a `2xx` status. **Anything else is a failed delivery:** a non-`2xx` status, a connection Vatly can't establish, or a response that doesn't arrive before Vatly's delivery timeout. Vatly retries a failed delivery with backoff, so a transient problem on your side (a deploy, a brief outage, a slow dependency) recovers on its own once your endpoint is healthy again.

Every retry carries the **same event id** (in the body and in `Vatly-Event-Id`) and a **fresh Vatly-Signature**. So deduplicate on the `id` from the verified body (a retried delivery is the same event, not a new one) and verify the signature on every attempt independently.

The exact timeout and retry cadence, how long Vatly waits for a response, how many attempts it makes, and over what total window, are operational details Vatly tunes over time, so they aren't pinned here. Integrate against the behavior rather than specific numbers: trust the retries, deduplicate on the event's `id`, and your integration keeps working if those values change.

<tip>

**Don't race the timeout by doing your work before you answer.** If you run heavy processing before returning `2xx`, a slow run can blow past the timeout, Vatly counts the delivery as failed, and you get a retry for work you already did. Acknowledge first: store the event (or enqueue its `id`), return `2xx` right away (aim for within a second or two), then do the real work asynchronously. A fast acknowledgement stays comfortably inside any timeout no matter how heavy the downstream work is, and because retries deduplicate on the event's `id`, a crash between acknowledging and processing is safe to recover from.

</tip>

## Event types

The `eventName` field identifies what happened. The available events are listed below. For `order.*` events, `object` is the full [Order](/api-reference/orders#the-order-model), including its `discounts` and each line's `discounts` (empty when the order has no discount); accept `discountType` values you don't recognize, because more may be added.

<table>
<thead>
  <tr>
    <th>
      Event
    </th>
    
    <th>
      Description
    </th>
  </tr>
</thead>

<tbody>
  <tr>
    <td>
      <code>
        checkout.paid
      </code>
    </td>
    
    <td>
      A checkout was paid successfully.
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        checkout.failed
      </code>
    </td>
    
    <td>
      Legacy: not created for payment attempts since the rollout on 7 December 2026, because a failed payment now returns the buyer to the same checkout to try again (see <a href="#when-a-payment-attempt-does-not-succeed">
        When a payment attempt does not succeed
      </a>
      
      ). An older event can still arrive as a retry; keep handling it if you already do.
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        checkout.canceled
      </code>
    </td>
    
    <td>
      The buyer canceled the checkout with the checkout's own cancel button. The checkout has ended. Events created before the rollout on 7 December 2026 were also sent for a cancel on the payment provider's page (see <a href="#events-sent-before-the-7-december-2026-rollout">
        Events sent before the 7 December 2026 rollout
      </a>
      
      ).
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        checkout.expired
      </code>
    </td>
    
    <td>
      The checkout expired without being paid. The checkout has ended. Events created before the rollout on 7 December 2026 were also sent for an expired payment attempt (see <a href="#events-sent-before-the-7-december-2026-rollout">
        Events sent before the 7 December 2026 rollout
      </a>
      
      ).
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        customer.newsletter_consent_given
      </code>
    </td>
    
    <td>
      A customer ticked the newsletter box at checkout and the order was paid. <code>
        object
      </code>
      
       is the <a href="/api-reference/customers#newsletter-consent">
        Customer
      </a>
      
      , whose <code>
        newsletterConsent
      </code>
      
       holds the statement the customer saw. Use it to add the customer to your own mailing list. A checkout where the box stays unticked sends nothing and does not withdraw an earlier consent.
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        order.paid
      </code>
    </td>
    
    <td>
      An order payment was successful.
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        order.canceled
      </code>
    </td>
    
    <td>
      An order was canceled. When payment recovery for an unpaid order is exhausted, that order is canceled and carries <code>
        cancellationReason: payment_failure
      </code>
      
      .
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        order.chargeback_received
      </code>
    </td>
    
    <td>
      A chargeback was received for an order.
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        order.chargeback_completed
      </code>
    </td>
    
    <td>
      A chargeback was lost or accepted. The Chargeback's <code>
        status
      </code>
      
       says which (<code>
        lost
      </code>
      
       or <code>
        accepted
      </code>
      
      ), and its <code>
        settlementAmount
      </code>
      
       is the part of your share of the sale it takes back. One event per lost or accepted dispute cycle; deliveries may be retried.
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        order.chargeback_reversed
      </code>
    </td>
    
    <td>
      A chargeback was reversed.
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        order.payment_failed
      </code>
    </td>
    
    <td>
      A payment for this order failed and Vatly's automated payment recovery (dunning) now covers it. Delivered once per failed order, when the order enters recovery, not on each retry. Recovery runs per payment method: if another order on the same payment method fails while recovery is already running (an immediate upgrade charge during a renewal's recovery, say), it joins that recovery and you receive its own <code>
        order.payment_failed
      </code>
      
      . If recovery succeeds you receive <code>
        order.paid
      </code>
      
       for each recovered order; if it is exhausted the related subscriptions are canceled. See <a href="#handling-failed-subscription-payments">
        Handling failed subscription payments
      </a>
      
      .
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        refund.completed
      </code>
    </td>
    
    <td>
      A refund was processed successfully.
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        refund.failed
      </code>
    </td>
    
    <td>
      A refund failed to process.
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        refund.canceled
      </code>
    </td>
    
    <td>
      A refund was canceled.
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        subscription.started
      </code>
    </td>
    
    <td>
      A subscription was started.
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        subscription.canceled_immediately
      </code>
    </td>
    
    <td>
      A subscription was canceled with immediate effect at the merchant's request. <code>
        object
      </code>
      
       is the subscription and carries <code>
        cancellationReason: merchant_request
      </code>
      
      .
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        subscription.canceled_for_nonpayment
      </code>
    </td>
    
    <td>
      Payment recovery for a failed renewal was exhausted, so the subscription was canceled with immediate effect. <code>
        object
      </code>
      
       is the subscription and carries <code>
        cancellationReason: payment_failure
      </code>
      
      .
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        subscription.canceled_with_grace_period
      </code>
    </td>
    
    <td>
      A subscription was canceled; the customer keeps access until the period ends.
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        subscription.cancellation_grace_period_completed
      </code>
    </td>
    
    <td>
      The grace period after a cancellation ended.
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        subscription.resumed
      </code>
    </td>
    
    <td>
      A canceled subscription was resumed during its grace period.
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        subscription.billing_updated
      </code>
    </td>
    
    <td>
      A subscription's billing details changed, in practice the mandate (payment method on file), e.g. a refreshed masked payment-method identifier.
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        subscription.updated
      </code>
    </td>
    
    <td>
      A subscription changed. Fires on an immediate change, when a scheduled change takes effect at renewal, and when a renewal payment is confirmed. <code>
        object
      </code>
      
       is the subscription after the change; the envelope's <code>
        reason
      </code>
      
       says which case it is: <code>
        updated_immediately
      </code>
      
       (a plan, price, interval, or quantity change took effect now), <code>
        updated_on_renewal
      </code>
      
       (a scheduled change took effect at renewal, before the renewal is paid), or <code>
        renewed
      </code>
      
       (a renewal payment was confirmed, so <code>
        renewedAt
      </code>
      
       / <code>
        renewedUntil
      </code>
      
       moved). See the <a href="#payload-details-for-specific-events">
        payload details
      </a>
      
       below.
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        subscription.update_scheduled
      </code>
    </td>
    
    <td>
      A plan, price, or quantity change was scheduled to take effect at the next billing cycle. <code>
        object
      </code>
      
       is the subscription as it is <em>
        today
      </em>
      
      ; the target values are carried in <code>
        object.scheduledUpdate
      </code>
      
      .
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        one_off_product.update_submitted
      </code>
    </td>
    
    <td>
      An update to a one-off product was submitted and is awaiting review. <code>
        object
      </code>
      
       is the one-off product, with the requested changes in <code>
        object.pendingUpdates
      </code>
      
       and <code>
        object.updateStatus: pending
      </code>
      
      .
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        one_off_product.update_approved
      </code>
    </td>
    
    <td>
      A submitted one-off product update was approved and is now live. <code>
        object
      </code>
      
       is the one-off product with the new values applied and <code>
        object.pendingUpdates: null
      </code>
      
      .
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        one_off_product.update_rejected
      </code>
    </td>
    
    <td>
      A submitted one-off product update was rejected. <code>
        object
      </code>
      
       is the unchanged one-off product with <code>
        object.pendingUpdates: null
      </code>
      
      .
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        one_off_product.archived
      </code>
    </td>
    
    <td>
      A one-off product was archived and can no longer be sold. <code>
        object
      </code>
      
       is the one-off product with a non-null <code>
        object.archivedAt
      </code>
      
      .
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        one_off_product.unarchived
      </code>
    </td>
    
    <td>
      An archived one-off product was put back on sale. <code>
        object
      </code>
      
       is the one-off product with <code>
        object.archivedAt: null
      </code>
      
      .
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        subscription_plan.update_submitted
      </code>
    </td>
    
    <td>
      An update to a subscription plan was submitted and is awaiting review. <code>
        object
      </code>
      
       is the subscription plan, with the requested changes in <code>
        object.pendingUpdates
      </code>
      
       and <code>
        object.updateStatus: pending
      </code>
      
      .
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        subscription_plan.update_approved
      </code>
    </td>
    
    <td>
      A submitted subscription plan update was approved and is now live. <code>
        object
      </code>
      
       is the subscription plan with the new values applied and <code>
        object.pendingUpdates: null
      </code>
      
      .
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        subscription_plan.update_rejected
      </code>
    </td>
    
    <td>
      A submitted subscription plan update was rejected. <code>
        object
      </code>
      
       is the unchanged subscription plan with <code>
        object.pendingUpdates: null
      </code>
      
      .
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        subscription_plan.archived
      </code>
    </td>
    
    <td>
      A subscription plan was archived and closed to new business. <code>
        object
      </code>
      
       is the subscription plan with a non-null <code>
        object.archivedAt
      </code>
      
      .
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        subscription_plan.unarchived
      </code>
    </td>
    
    <td>
      An archived subscription plan was re-opened to new business. <code>
        object
      </code>
      
       is the subscription plan with <code>
        object.archivedAt: null
      </code>
      
      .
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        webhook.setup
      </code>
    </td>
    
    <td>
      A verification call Vatly sends when you register a webhook endpoint or change its URL. See the <a href="#payload-details-for-specific-events">
        payload details
      </a>
      
       below.
    </td>
  </tr>
</tbody>
</table>

### Payload details for specific events

A few events put extra structure in the payload worth calling out.

**object is the affected resource,** keyed by its own `resource` field (`order`, `chargeback`, `refund`, `subscription`, `checkout`, `customer`, `one_off_product`, `subscription_plan`, or `webhook`). For chargeback events this differs from `entityType`: `order.chargeback_received`, `order.chargeback_completed` and `order.chargeback_reversed` carry `entityType: order` (the order the chargeback belongs to), but the `object` itself is a Chargeback.

**subscription.update_scheduled** carries the subscription's *current* state in `object`, plus the future target values in `object.scheduledUpdate` (`subscriptionPlanId`, `name`, `description`, `basePrice`, `quantity`, `interval`, `intervalCount`, `effectiveAt`). The same `scheduledUpdate` object is also returned on the subscription resource by the REST API, so you can reconcile a pending change at any time without relying on this once-delivered event. When that scheduled change takes effect at renewal, Vatly sends `subscription.updated` with `reason: updated_on_renewal`; an immediate change instead arrives as `subscription.updated` with `reason: updated_immediately`. In both cases the delivered `object` already reflects the new values and has no pending `scheduledUpdate`.

**subscription.updated and the reason field.** This event fires for three distinct causes, told apart by the envelope's `reason`: `updated_immediately`, `updated_on_renewal`, or `renewed`. A renewal that also applies a scheduled change therefore emits *two* events (`subscription.updated` with `reason: updated_on_renewal` when the change takes effect, then `subscription.updated` with `reason: renewed` once the renewal is paid), each with its own stable event `id`. Test-mode renewals, including fast-forwarded ones, emit these too. New `reason` values may be added; treat an unknown one as a generic change and re-read the subscription from `object`.

If a renewal payment settles after the subscription has ended, Vatly sends `order.paid` but does not report the subscription as renewed. When a mixed order includes lines canceled before the payment started, those lines are automatically refunded, with the usual refund events and credit note. A payment that started before cancellation is not automatically refunded by this rule.

Previously deferred below-minimum amounts are an exception: they can be collected alongside another active or trial subscription on the same payment mandate and are not automatically refunded. They never cause a separate debit for the ended subscription.

**webhook.setup** is delivered when you register an endpoint (or change its URL) to confirm it's reachable. It arrives as a normal, signed delivery (`entityType: webhook`, `object` is the secret-free endpoint config), so there's nothing special to parse: just acknowledge it with a `2xx`. Unlike event deliveries, this call is a one-shot verification check and is **not** retried (see [Delivery and retries](#delivery-and-retries)), so a non-`2xx` response fails endpoint registration. It is also the one event that is never persisted, so it does not appear on the [Get webhook event](/api-reference/webhook-events) endpoint.

### Example: `subscription.started`

```json [subscription.started]
{
  "id": "webhook_event_b167W0AChY7Z0Amr",
  "resource": "webhook_event",
  "eventName": "subscription.started",
  "reason": null,
  "entityType": "subscription",
  "entityId": "subscription_QdEpFhdSrG4Y3DnfsdqsH",
  "testmode": false,
  "createdAt": "2024-01-15T10:30:00Z",
  "object": {
    "id": "subscription_QdEpFhdSrG4Y3DnfsdqsH",
    "resource": "subscription",
    "customerId": "customer_Bm7xNvPwKr3YjTgHcZaE",
    "subscriptionPlanId": "subscription_plan_Rk5pQrSvWm8NjLhYbUcP",
    "testmode": false,
    "name": "Premium Plan",
    "status": "active",
    "basePrice": { "value": "99.99", "currency": "EUR" },
    "quantity": 1,
    "interval": "month",
    "intervalCount": 1,
    "startedAt": "2024-01-15T10:30:00Z",
    "nextRenewalAt": "2024-02-15T10:30:00Z",
    "links": {
      "self": {
        "href": "https://api.vatly.com/v1/subscriptions/subscription_QdEpFhdSrG4Y3DnfsdqsH",
        "type": "application/json"
      },
      "customer": {
        "href": "https://api.vatly.com/v1/customers/customer_Bm7xNvPwKr3YjTgHcZaE",
        "type": "application/json"
      }
    }
  },
  "links": {
    "self": {
      "href": "https://api.vatly.com/v1/webhook-events/webhook_event_b167W0AChY7Z0Amr",
      "type": "application/json"
    }
  }
}
```

## When a payment attempt does not succeed

A buyer can cancel on the payment provider's page, have a payment fail, or let a payment page expire. None of these end the checkout. Vatly sends the buyer back to the same checkout, shows a short message and lets them choose a payment method again, as often as they need while the checkout is open. Vatly sends no webhook for an unsuccessful attempt, and the checkout keeps the status `created`. A retry does not extend the checkout: its `expiresAt` stays the same.

The checkout ends only when:

- it is paid: `checkout.paid`;
- the buyer cancels it with the checkout's own cancel button: `checkout.canceled`, and the buyer goes to your `redirectUrlCanceled`;
- it expires unpaid: `checkout.expired`.

For a checkout that charges the buyer for a sale, a buyer who tried several payment methods before paying produces one `checkout.paid` and no checkout event for the attempts that did not succeed. The other events for the purchase, such as `order.paid` and `subscription.started`, are sent as usual, and any delivery can be retried, so keep deduplicating on the event's `id`. If two attempts of such a checkout are both paid, for example in two browser tabs, the first one pays the checkout and Vatly refunds the other automatically. This does not cover payment-method-verification checkouts or any checkout that includes a free trial and whose amount due now is below Vatly's minimum payment amount, including when it contains a paid item. There each paid attempt can send its own `checkout.paid`, and Vatly does not refund the extra one automatically. So handle `checkout.paid` idempotently per checkout `id`, not only per event. In the rare case that a payment completes after the checkout was canceled or expired, Vatly still books the sale and sends `checkout.paid`, so let a later `checkout.paid` win over an earlier `checkout.canceled` or `checkout.expired`.

While an earlier payment attempt may still complete, for example a payment page the buyer left open in another tab, Vatly waits for it: the checkout does not offer its cancel button, and the checkout can stay `created` after its `expiresAt` until that payment is final. So decide that a buyer abandoned the checkout from `checkout.canceled`, `checkout.expired` or the checkout's `status`, not from a timer based on `expiresAt`. For abandoned-cart or win-back flows, use `checkout.canceled` and `checkout.expired`.

### Events sent before the 7 December 2026 rollout

Before the rollout on 7 December 2026 an unsuccessful payment attempt ended the checkout: Vatly sent `checkout.failed` for a failed payment, and `checkout.canceled` or `checkout.expired` when the buyer canceled on the payment provider's page or the payment expired there. Vatly no longer creates these events for payment attempts, but one created before the rollout can still be delivered as a retry, with its original event `id`. Keep your existing `checkout.failed` handler and your deduplication, and treat such an older `checkout.canceled` or `checkout.expired` as what it meant then: that checkout ended unpaid.

## Handling failed subscription payments

When a subscription renewal payment fails, Vatly runs an automated **payment recovery** process (dunning) on your behalf. You never have to schedule your own retries, but you do decide when to restrict access.

Here is what happens, and what you receive:

1. The renewal payment fails and recovery begins. You receive a single `order.payment_failed` webhook for the renewal order (sent once, when recovery starts, not on each retry). Recovery runs per payment method: if another order on the same payment method fails while it is running (an immediate upgrade charge, say), that order joins the recovery and you receive its own `order.payment_failed`. The subscription's `status` stays `active` throughout recovery: it does **not** move to a "past due" state, and `on_grace_period` is never used for payment failure. That status means a *voluntary* cancellation that keeps access until the period ends.
2. Vatly attempts to recover the payment, and how it does so depends on why the charge failed:

  - **Soft decline** (e.g. insufficient funds, a temporary decline): the payment method is still valid, so Vatly automatically re-attempts the charge over a multi-week window, emailing the customer along the way.
  - **Hard decline** (e.g. an expired, canceled, or invalid payment method): retrying cannot succeed, so Vatly instead prompts the customer to supply a new payment method, on a shorter window.
3. **If recovery succeeds**, the original renewal order is paid and you receive `order.paid` for that same order. Because the subscription was never interrupted, access simply continues. Nothing else is needed.
4. **If recovery is exhausted** (the customer never resolves it), Vatly cancels the subscription: you receive `subscription.canceled_for_nonpayment` and the subscription `status` becomes `canceled` with `cancellationReason: payment_failure`. Each order that is still unpaid is canceled too: you receive `order.canceled` for it, and the order `status` becomes `canceled` with `cancellationReason: payment_failure`.

### Recommended integration

Gate access on the events, not on a timer you keep in sync with ours:

- On `order.payment_failed`: keep access on, and start your own grace period if your product has one.
- On `order.paid` for the same order: recovery succeeded, so clear that grace period.
- If your grace period elapses with no matching `order.paid`: restrict access on your side if you wish. Vatly's recovery keeps running underneath, so a later `order.paid` lets you restore access automatically.
- On the subscription's cancellation: remove access permanently.

<note>

The number of retry attempts and the exact retry cadence are operational details that Vatly tunes over time. Integrate against these webhook events rather than against specific durations or attempt counts.

</note>

## Inspecting webhooks

To make integrating Vatly as smooth as possible, you can inspect a detailed webhook history in your Vatly dashboard.

If you store the event ID from a webhook delivery, you can also retrieve the full stored event later via the API:

- [Get webhook event](/api-reference/webhook-events)

That endpoint returns the event metadata plus the exact resource snapshot that was delivered at the time.

## Testing webhook flows

For recurring billing flows, Vatly also exposes a test helper so you can trigger webhook-producing scenarios in test mode:

- [Fast-forward subscription renewal](/api-reference/test-helpers)

This is useful when you want to verify renewals and the events they produce without waiting for real billing dates.

---

## Verifying signatures

To know for sure that a webhook was sent by Vatly and not a malicious actor, verify the signature on every delivery. Vatly signs each request with the `Vatly-Signature` header, which has the structured form:

```text
Vatly-Signature: t=<unix_seconds>,v1=<hex_hmac_sha256>
```

- `t` is the Unix timestamp (in seconds) when the signature was generated.
- `v1` is `HMAC-SHA256("{t}.{rawBody}", yourWebhookSecret)`, hex-encoded (the timestamp and a literal `.` prepended to the **exact raw request body**).

To verify a delivery:

1. Parse `t` and `v1` out of the header.
2. Reject the request if `t` is more than **300 seconds** (5 minutes) from your server's current time. This guards against replay.
3. Recompute the HMAC over `"{t}.{rawBody}"` using your webhook secret and the **raw request body bytes** (not a re-serialized copy; re-encoding JSON changes the bytes and breaks the signature).
4. Compare your value against `v1` using a constant-time comparison.

<note>

Future signature schemes will ship alongside `v1` (e.g. `t=…,v1=…,v2=…`). Match on the `v1=` key specifically rather than assuming the order or the only scheme present, so your code keeps working when new versions are added.

</note>

<tip>

If you use a Vatly SDK, signature verification is built in, for example PHP's `Vatly\API\Webhooks\Webhook::parse($rawBody, $signatureHeader, $secret)` or the Node SDK's `constructEvent()`. They parse the header, enforce the tolerance window, and verify the HMAC for you, throwing on failure.

</tip>

To verify it yourself:

<code-group>

```js [JavaScript]
import crypto from 'node:crypto'

// `rawBody` must be the exact bytes Vatly sent (e.g. express.raw()), not a parsed object.
function verifyVatlySignature(rawBody, header, secret, toleranceSeconds = 300) {
  const parts = Object.fromEntries(header.split(',').map((kv) => kv.split('=')))
  const timestamp = Number(parts.t)
  const signature = parts.v1
  if (!timestamp || !signature) throw new Error('Malformed Vatly-Signature header')

  // Replay protection
  if (Math.abs(Math.floor(Date.now() / 1000) - timestamp) > toleranceSeconds) {
    throw new Error('Signature timestamp outside tolerance window')
  }

  const expected = crypto
    .createHmac('sha256', secret)
    .update(`${timestamp}.${rawBody}`)
    .digest('hex')

  if (!crypto.timingSafeEqual(Buffer.from(expected), Buffer.from(signature))) {
    throw new Error('Invalid Vatly signature')
  }
}
```

```python [Python]
import hashlib
import hmac
import time

def verify_vatly_signature(raw_body: str, header: str, secret: str, tolerance_seconds: int = 300) -> None:
    parts = dict(part.split("=", 1) for part in header.split(","))
    timestamp, signature = parts.get("t"), parts.get("v1")
    if not timestamp or not signature:
        raise ValueError("Malformed Vatly-Signature header")

    # Replay protection
    if abs(int(time.time()) - int(timestamp)) > tolerance_seconds:
        raise ValueError("Signature timestamp outside tolerance window")

    message = f"{timestamp}.{raw_body}".encode()
    expected = hmac.new(secret.encode(), message, hashlib.sha256).hexdigest()

    if not hmac.compare_digest(expected, signature):
        raise ValueError("Invalid Vatly signature")
```

```php [PHP]
$payload = file_get_contents('php://input');
$header = $_SERVER['HTTP_VATLY_SIGNATURE'] ?? '';
$toleranceSeconds = 300;

$parts = [];
foreach (explode(',', $header) as $part) {
    [$key, $value] = array_pad(explode('=', $part, 2), 2, null);
    $parts[trim((string) $key)] = trim((string) $value);
}
$timestamp = $parts['t'] ?? null;
$signature = $parts['v1'] ?? null;

if (! $timestamp || ! $signature || abs(time() - (int) $timestamp) > $toleranceSeconds) {
    http_response_code(400);
    exit('Invalid signature');
}

$expected = hash_hmac('sha256', $timestamp . '.' . $payload, $secret);

if (hash_equals($expected, $signature)) {
    // Request is verified
} else {
    http_response_code(400);
    exit('Invalid signature');
}
```

</code-group>

Keep your webhook secret safe and never commit it to source control. If it leaks, you can no longer trust that a given webhook was sent by Vatly.
