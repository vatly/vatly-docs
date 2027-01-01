# Checkouts

> Create a hosted payment page, then redirect the customer to checkout.getUrl().

Create a hosted payment page, then redirect the customer to `checkout.getUrl()`.

## One-off or mixed purchases

```ts
import type { Vatly } from '@getvatly/fluent';

export async function buyProduct(
  vatly: Vatly, customerId: string, productId: string, purchaseId: string,
) {
  const checkout = await vatly.checkoutBuilder({ vatlyId: customerId })
    .withItems([{ id: productId, quantity: 2 }])
    .withMetadata({ purchaseId })
    .withLocale('en_US')
    .create({}, { idempotencyKey: `checkout:${purchaseId}` });
  return { id: checkout.id, url: checkout.getUrl() };
}
```

Set both redirect URLs in [configuration](/packages/fluent-js/configuration), or use
`withRedirectUrlSuccess(url)` and `withRedirectUrlCanceled(url)` on the builder.
`withItems` appends items and supports mixed carts.

## Subscription checkout

```ts
import type { Vatly } from '@getvatly/fluent';

export async function startSubscription(
  vatly: Vatly, customerId: string, planId: string, purchaseId: string,
) {
  return vatly.subscribe({ vatlyId: customerId })
    .toPlan(planId)
    .withQuantity(3)
    .withTrialDays(14)
    .create({}, { idempotencyKey: `subscribe:${purchaseId}` });
}
```

`subscribe` makes no request until `create()`, which creates a checkout, not a
subscription. The subscription builder uses one plan; use `checkoutBuilder` for
mixed carts. Quantity and trial days must be positive safe integers. Omit trial
methods for no trial, or use `withTrialEndsAt(date)` to round up to whole days.

## Discounts

```ts
import type { Vatly } from '@getvatly/fluent';

export async function startWithDiscount(vatly: Vatly, customerId: string, planId: string) {
  return vatly.subscribe({ vatlyId: customerId })
    .toPlan(planId)
    .withTrialDays(14)
    .withPercentageDiscount(20, 'Launch offer')
    .create();
}
```

For a fixed amount, call `withAmountDiscount('10.00', 'Welcome')` instead; it
takes a decimal string in EUR or an `EurMoney`. The discount reduces each
product's first payment, and renewals are charged the full price. For a
subscription on trial, that is its first payment after the trial. A fixed amount
is on the products' tax basis: excluding taxes on tax-exclusive prices, including
them on tax-inclusive ones. The description, up to 255 characters, is shown on the
checkout, the receipt and the invoice. Vatly takes one discount per checkout for
now; each call adds one, so a second returns a `422`. The resulting order lists
the discount; see [Orders](/packages/fluent-js/orders#discounts) and the
[Discounts guide](https://docs.vatly.com/guides/discounts).

## Prefill the billing address

```ts
import type { Vatly } from '@getvatly/fluent';

export function prefilledCheckout(vatly: Vatly, productId: string) {
  return vatly
    .checkoutBuilder()
    .withItems([{ id: productId }])
    .withBillingAddress({
      fullName: 'Ada Lovelace',
      companyName: 'Analytical Engines BV',
      streetAndNumber: 'Keizersgracht 1',
      postalCode: '1015 AA',
      city: 'Amsterdam',
      country: 'NL',
      taxId: 'NL123456789B01',
    })
    .create();
}
```

`withBillingAddress()` prefills the hosted checkout's billing fields; the customer
can still edit them. A `country` takes precedence over the customer's IP address
when Vatly determines their country. A `taxId` is only a prefill and is not
registered until the customer submits the checkout.

## Payloads and retries

Use a new builder per purchase. `payload(overrides?)` returns a detached request
snapshot without calling the API. `create(overrides?, requestOptions?)` returns the
SDK checkout plus `getUrl()`. On plain SDK checkouts, read `links.checkoutUrl.href`.

Persist the purchase ID before calling `create()`. Reuse its idempotency key on
retries; use a new key for a new purchase. Validate customer, product, price, and
redirect overrides on the server rather than passing browser input through.

`inTestmode()` and `inLiveMode()` check the API key's mode; they do not change it.
For a known customer, [create or bind them first](/packages/fluent-js/customers) and authorize their
ID. An email-only profile does not create a customer. Omit the profile for an
anonymous checkout where the API supports it.

Save the checkout ID. Confirm payment through [webhooks](/packages/fluent-js/webhooks), not the return page.
For product and checkout fields, see the [Checkouts API reference](https://docs.vatly.com/api-reference/checkouts)
and [Subscription Plans](https://docs.vatly.com/api-reference/subscription-plans).
