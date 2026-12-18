# Introduction

> Vatly is the European merchant of record for AI, software and digital products. Sell worldwide with payments, tax and compliance handled.

Vatly is the European merchant of record for AI, software and digital products. It becomes the legal seller on every sale and handles payments, tax and compliance, so you just ship. Sell subscriptions and one-off products through a single API.

To understand what adopting Vatly involves, start with [Build your own integration](/guides/build-your-own-integration). Using a specific platform? Find [Lovable payments with Vatly](/integrations/lovable) and [Bolt payments with Vatly](/integrations/bolt) under **Integrations**, with platform-specific setup and agent prompts.

<card-group>
<card icon="i-heroicons:shopping-cart" title="Hosted Checkouts" to="/api-reference/checkouts">

Create hosted checkout sessions with one API call. Support for one-off products and subscription plans with automatic tax calculation.

</card>

<card icon="i-heroicons:arrow-path" title="Subscriptions" to="/api-reference/subscriptions">

Full subscription lifecycle management. Handle upgrades, downgrades, proration, trials, and cancellations.

</card>

<card icon="i-heroicons:document-text" title="Orders & Invoices" to="/api-reference/orders">

Every payment generates an order with automatic tax calculation and invoicing. Vatly handles EU VAT, US sales tax, and reporting as your Merchant of Record.

</card>

<card icon="i-heroicons:bell-alert" title="Webhooks" to="/guides/webhooks">

Real-time event notifications for checkouts, orders, subscriptions, refunds, and chargebacks.

</card>
</card-group>

## Get started in minutes

1. Create a new account at [vatly.com](https://my.vatly.com).
2. Grab your API keys from **Developers » API keys**.
3. Connect your Mollie account.
4. Set up your products.
5. Integrate Vatly using one of our [packages](/packages).

## Going live

Test mode works from the start, so you can build and test your integration right away. Your live keys work once Vatly has approved you and Mollie has verified your business.

- **Product review.** Vatly is the seller on every sale, so it reviews every product before it goes on sale. A review typically takes one to two business days, and you get an email whether or not the product is approved.
- **Mollie verification.** Mollie verifies your business on your own connected Mollie account. Connect the account you already have, or open one in the same flow.
- **Payouts.** Vatly settles with you once per settlement period, which is one calendar month by default. No later than 8 calendar days after each period ends, Vatly authorises Mollie to transfer what you earned in that period to your Mollie balance. You set up the payout from Mollie to your bank yourself. See [Payouts & Settlement](/guides/payouts).

## Next steps

- [Build your own integration](/guides/build-your-own-integration): plan what your app needs and brief your developer or agent
- [Quickstart guide](/guides/quickstart): make your first API call
- [Authentication](/guides/authentication): learn how API keys work
- [API Reference](/api-reference/customers): explore all endpoints
- [PHP SDK](/packages/php/readme): get the official PHP package
- [Download OpenAPI spec](https://docs.vatly.com/openapi.yaml) for code generation and tooling
