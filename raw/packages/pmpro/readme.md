# Paid Memberships Pro

> Sell Paid Memberships Pro (PMPro) memberships with Vatly as the Merchant of Record, so you don't have to handle VAT yourself.

Sell Paid Memberships Pro (PMPro) memberships with Vatly as the Merchant of Record, so you don't have to handle VAT yourself.
Vatly is the European Merchant of Record for AI, software and digital products: it is the legal seller on every sale, charges the right VAT for each member's country on every renewal, issues the invoices and credit notes, and carries the compliance burden.
This plugin adds Vatly as a payment gateway to PMPro.

<warning>

**Alpha.** The plugin can still change in ways that need you to update your setup. Try it in Vatly test mode before you take live payments with it.

</warning>

## What you get

- **Hosted checkout.** Members pay at Vatly's hosted checkout (cards, iDEAL, Apple Pay, SEPA). PayPal is in progress, expected in Q1 2027.
- **VAT handled for you.** Vatly charges VAT per country, applies the right rate on every renewal, and issues compliant invoices as the seller, so you don't maintain `pmpro_tax` filter snippets or tax tables.
- **Membership sync.** Webhooks keep PMPro in step: levels are assigned on payment, changed when a member switches plan, and revoked on cancellation.
- **Invoices where members look.** Links to Vatly's invoice and credit notes appear on the confirmation page, the member's order page and the admin order screen.
- **PMPro keeps the rest.** Membership levels, content gating, member dashboards and discount codes work as before, and Vatly can run next to another gateway and the VAT Tax add-on.

## Requirements

- WordPress 6.5 or newer
- PHP 8.1 or newer
- [Paid Memberships Pro](https://www.paidmembershipspro.com) 3.x, installed and active
- A [Vatly](https://vatly.com) account

## Quick start

### 1. Install the plugin

The plugin is not on WordPress.org. Download the zip from the [latest release](https://github.com/vatly/vatly-pmpro/releases/latest), then in WordPress go to **Plugins → Add New → Upload Plugin**, choose the zip, and activate it. The zip includes the plugin's dependencies, so you don't need Composer.

If your site manages its plugins with Composer, such as a Bedrock site with `composer/installers`, require the plugin from Packagist instead. Its `vatly/vatly-fluent-php` dependency is an alpha release, so allow alpha packages first. `prefer-stable` keeps the stable `vatly/vatly-api-php` SDK and your other dependencies on stable releases:

```bash
composer config minimum-stability alpha
composer config prefer-stable true
composer require vatly/vatly-pmpro
```

The plugin installs as `vatly-gateway-for-paid-memberships-pro` in your plugins directory, the same name the zip uses, so you can switch between the two. Its dependencies load through your site's Composer autoloader, which Bedrock includes. Then activate the plugin in WordPress.

### 2. Connect Vatly

1. **Add your credentials.** Go to **Memberships → Settings → Payments** and open the **Vatly** gateway. Enter your **Live API key**, **Test API key** and **Webhook signing secret** from the **Developers** section of your Vatly dashboard, and save.
2. **Register the webhook in Vatly.** The settings screen shows your webhook URL:```text
https://your-site.com/wp-json/vatly/v1/webhook
```

<br />

Paste it into your Vatly dashboard under **Developers → Webhooks**, using the signing secret you entered above.

### 3. Map your membership levels

Edit each membership level you want billed through Vatly and paste the matching plan ID from **Manage Products** in your Vatly dashboard into the **Vatly plan ID** field.

Members pay the price of the Vatly plan, not the PMPro level price, so set both to the same amount. Selling to consumers? Create the plan as tax-inclusive, so buyers pay exactly the price you show and the VAT comes out of it. Tax-exclusive plans add VAT at checkout, so show those prices as "excl. VAT".

### 4. Test, then go live

Run a test checkout in Vatly test mode and check that the member gets the level and the confirmation page links the Vatly invoice. Then set PMPro's **Gateway Environment** from **Sandbox** to **Live**.

## Switching from another gateway or the VAT add-on

Map every level to a Vatly plan first, then select **Vatly** as the gateway under **Memberships → Settings → Payments**. Members who subscribed through your previous gateway stay billed there, so leave that gateway's webhook in place for their renewals.

You can keep offering a second gateway next to Vatly with an add-on such as Pay by Check. The checkout shows the button and fields of the gateway the member picks.

The [VAT Tax add-on](https://www.paidmembershipspro.com/add-ons/vat-tax/) can stay active. Vatly works out the member's country, checks VAT numbers and charges VAT on its own checkout, so on checkouts paid with Vatly the add-on's country and VAT number fields, its checks, its tax and its price note are skipped. Checkouts with your other gateways still use the add-on. If Vatly is your only gateway, you can deactivate the add-on; the plugin shows a reminder while it is active.

## Webhooks

Webhooks are refused until a webhook signing secret is saved. Until then the endpoint answers `503` and processes nothing; Vatly retries the delivery once the secret is saved. Webhooks for the other mode than the API key in use (test or live) are refused with a `400`. The endpoint is only registered while Paid Memberships Pro is active.

## Saved keys and secrets

The API keys and webhook signing secret are stored encrypted, keyed from your WordPress salts or a `VATLY_PMPRO_ENCRYPTION_KEY` constant in `wp-config.php`. The settings screen never shows saved values:

- Leave a field blank to keep its saved value.
- Tick **Remove saved value** to delete it.

If the WordPress salts or the encryption key change, enter the API keys and webhook secret again.

## Invoices and credit notes

Vatly issues the VAT invoice and, for refunds, the credit note. Links to them appear on the checkout confirmation page, on the member's order (invoice) page, and on the admin order screen. The links are fetched fresh from Vatly when shown and never stored.

A completed refund marks the PMPro order as refunded and keeps the membership.

## Cancellations

Cancelling a membership in WordPress cancels the subscription at Vatly, so renewals stop being charged.

## Support

The source and issue tracker are on [GitHub](https://github.com/vatly/vatly-pmpro).
