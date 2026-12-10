# Migrate from Lemon Squeezy

> Step by step: move your Lemon Squeezy store to Vatly, the European Merchant of Record, before Lemon Squeezy shuts down on 31 March 2027.

Lemon Squeezy stops processing payments, including subscription renewals, on **31 March 2027**. This guide walks you through moving your store to Vatly without interrupting your sales. Setting up Vatly takes days, not weeks. Moving your existing subscribers takes longer, because subscribers who subscribe again have to act, and their billing moves to Vatly when their paid Lemon Squeezy period ends. So go live on Vatly early.

Still deciding where to go? [Vatly vs Lemon Squeezy](https://vatly.com/vs/lemonsqueezy) compares fees, features and where each company is based.

## Is Vatly a fit?

Vatly is a Merchant of Record headquartered in the Netherlands and built on Mollie. It works for businesses headquartered in the EEA, the UK or Switzerland that sell AI, software or digital products. Check these before you start:

- **Payment methods.** Vatly supports cards, Apple Pay and European methods such as iDEAL | Wero, Bancontact and SEPA Direct Debit. PayPal is in progress, expected in Q1 2027.
- **Currencies.** Live payments are in EUR today. USD is coming soon, and you can already test it in test mode.
- **Checkout.** Vatly offers a hosted checkout. There's no overlay.
- **Delivery.** Vatly doesn't deliver files or license keys. Step 5 below shows how to deliver them yourself.

## Timeline

<table>
<thead>
  <tr>
    <th>
      When
    </th>
    
    <th>
      Step
    </th>
  </tr>
</thead>

<tbody>
  <tr>
    <td>
      Now
    </td>
    
    <td>
      <a href="https://vatly.com/register" rel="nofollow">
        Sign up for Vatly
      </a>
      
       and start in test mode. There's no setup or monthly fee; you only pay when you sell.
    </td>
  </tr>
  
  <tr>
    <td>
      Onboarding
    </td>
    
    <td>
      Connect or open a Mollie account, add your terms and privacy URLs, create your products and plans.
    </td>
  </tr>
  
  <tr>
    <td>
      Go live
    </td>
    
    <td>
      New customers buy through Vatly. Existing customers keep renewing on Lemon Squeezy.
    </td>
  </tr>
  
  <tr>
    <td>
      From go-live
    </td>
    
    <td>
      Invite your existing subscribers. Their billing moves to Vatly when each paid Lemon Squeezy period ends.
    </td>
  </tr>
  
  <tr>
    <td>
      Before 31 March 2027
    </td>
    
    <td>
      Close your Lemon Squeezy store once the last subscriber has moved.
    </td>
  </tr>
</tbody>
</table>

## 1. Export your data from Lemon Squeezy

Download your customers, orders and subscriptions using Lemon Squeezy's [export guide](https://docs.lemonsqueezy.com/help/orders/exporting-orders). You'll use the subscription export to see who renews when. Export before 31 March 2027, when your Lemon Squeezy access ends, and keep the export: invoices for past sales stay with Lemon Squeezy, which was the seller of those sales.

## 2. Start in test mode

Once you've signed up, find your test API key in the dashboard under **Developers » API keys**. You can build and test your whole integration in test mode before your account goes live. See [Testing](/guides/testing).

Connect or open your Mollie account now, so Mollie can verify your business while you build.

## 3. Set up your products

Create a product in the dashboard under **Manage Products**, or through the API, for each Lemon Squeezy product or variant you still sell: a [one-off product](/api-reference/one-off-products) or a [subscription plan](/api-reference/subscription-plans). Creating them in the dashboard is usually quicker than scripting it.

Vatly reviews every product before it goes on sale, because Vatly is the legal seller. Create your products in live mode too, early, so Vatly can review them while you build.

## 4. Connect your checkout

Point your buy buttons, pricing page and in-app upgrade flows at a Vatly [checkout](/api-reference/checkouts). Use the API, one of the [packages](/packages) or one of the [integrations](/integrations). Vatly's checkout is hosted, so replace a Lemon Squeezy checkout overlay with a link or redirect.

Then listen to [webhooks](/guides/webhooks) to grant and revoke access in your app.

<tip>

**Using Laravel?** Read [Migrating from Cashier](/packages/laravel/migrating-to-vatly). It shows how to run Vatly next to the Lemon Squeezy package in the same app, including both webhook endpoints and moving from the Lemon Squeezy overlay to Vatly's checkout.

</tip>

## 5. Deliver license keys and files

Lemon Squeezy delivered license keys and files for you. With Vatly you deliver them yourself, in one of two ways:

- **Use a licensing or delivery service**, such as Keygen, connected through Vatly webhooks.
- **Build it yourself.** Listen for `order.paid` to deliver a one-off purchase, and for `subscription.started` to grant a subscription, including one that starts with a trial. `order.paid` also arrives for every subscription renewal, so deliver only for order lines whose `productType` is `one_off_product`, and deduplicate on the event's `id`, because a delivery can arrive more than once. Revoke access when a subscription ends (`subscription.canceled_immediately`, `subscription.canceled_for_nonpayment` or `subscription.cancellation_grace_period_completed`), or when an order is fully refunded (`refund.completed`) or charged back (`order.chargeback_received`).

Either way, your keys then live outside your payment provider, so they don't have to move if you ever change provider again.

## 6. Go live and run both side by side

Once Vatly has approved your products and Mollie has verified your business, switch to your live API key. Use your live product IDs and register your webhook endpoint in live mode: test-mode products and webhook endpoints stay in test mode.

You don't have to switch everything on one day:

- Send every new purchase through Vatly.
- Leave existing subscriptions on Lemon Squeezy for now. They keep renewing there until you move them.
- Handle webhooks from both providers until the last Lemon Squeezy subscription has ended.

## 7. Move your existing subscribers

Invite each subscriber to subscribe on Vatly, then cancel their Lemon Squeezy subscription. For card subscribers, we can also move their existing mandates (see below). Start as soon as you're live:

- Send them a [Vatly checkout](/api-reference/checkouts) for their plan. To avoid charging twice, set `trialDays` so the trial runs until their paid Lemon Squeezy period ends. Vatly emails them ahead of the first charge after the trial.
- Depending on the payment method, the customer may pay a small amount to verify it. The checkout shows the amount, and whether it's refunded, before they pay.
- Once you receive `subscription.started` for their Vatly subscription, cancel their Lemon Squeezy subscription at the end of its current period. Their Vatly subscription is on its trial by then, so don't wait for it to become active.
- Consider giving them a reason to switch early rather than waiting for the deadline, such as a [discount](/guides/discounts) on their first Vatly payment.
- Tell customers why they're moving and what will change on their bank statement.

Annual subscribers whose Lemon Squeezy period runs past 31 March 2027 can move at any time: their trial on Vatly simply runs until the end of the period they paid for.

**PayPal subscribers:** Lemon Squeezy can't transfer PayPal subscriptions to any provider, so these customers need to subscribe again.

**Moving card subscriptions:** we can help migrate your card subscribers' existing mandates to Vatly, so they don't have to re-enter their details. [Contact us](mailto:hello@vatly.com) before you start and we'll plan the move with you.

## Before you close Lemon Squeezy

- Every link, button and email points to Vatly.
- All active subscribers have moved or been contacted.
- Your help pages explain where customers manage billing and find invoices.
- Your last Lemon Squeezy payout has arrived.

## Get help

Tell us you're coming from Lemon Squeezy when you [sign up](https://vatly.com/register), on [Discord](https://vatly.com/discord) or at [hello@vatly.com](mailto:hello@vatly.com). We'll help you plan the move and check your integration before you go live.

## Frequently asked questions

### Do I have to move to Stripe Managed Payments?

No. Lemon Squeezy recommends Stripe Managed Payments, but you can move to any provider. See [Vatly vs Stripe](https://vatly.com/vs/stripe) for how the two compare.

### How long does moving to Vatly take?

Setting up Vatly takes days. Invite your subscribers as soon as you're live: when a subscriber subscribes again on Vatly, their billing moves there once their paid Lemon Squeezy period ends.

### Can my Lemon Squeezy subscribers move to Vatly?

Yes. Subscribers can subscribe once on Vatly, with a trial until their paid Lemon Squeezy period ends, so nobody pays twice. We can also help migrate your card subscribers' existing mandates, so they don't have to re-enter their details. [Contact us](mailto:hello@vatly.com) before you start.

### Does Vatly support PayPal and USD?

PayPal is in progress, expected in Q1 2027. Live payments are in EUR today; USD is coming soon, and you can already test it in test mode.
