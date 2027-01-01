# Checkouts

> Checkouts create hosted payment pages for your customers.

Checkouts create hosted payment pages for your customers. When a checkout completes successfully, an Order is created.

For all fields and options, see the [Checkouts API reference](https://docs.vatly.com/api-reference/checkouts). The [OpenAPI spec](https://docs.vatly.com/openapi.yaml) is also available for tooling.

## The Checkout resource

<table>
<thead>
  <tr>
    <th>
      Name
    </th>
    
    <th>
      Type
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
        id
      </code>
    </td>
    
    <td>
      <code>
        string
      </code>
    </td>
    
    <td>
      Unique identifier for the checkout (<code>
        checkout_…
      </code>
      
      ).
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        resource
      </code>
    </td>
    
    <td>
      <code>
        string
      </code>
    </td>
    
    <td>
      Always <code>
        checkout
      </code>
      
      .
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        status
      </code>
    </td>
    
    <td>
      <code>
        string
      </code>
    </td>
    
    <td>
      <code>
        created
      </code>
      
      , <code>
        paid
      </code>
      
      , <code>
        canceled
      </code>
      
      , <code>
        failed
      </code>
      
      , or <code>
        expired
      </code>
      
      . A checkout stays <code>
        created
      </code>
      
       while the buyer retries after a canceled, failed or expired payment attempt; <code>
        failed
      </code>
      
       only appears on checkouts whose payment failed before the rollout on 7 December 2026.
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        customerId
      </code>
    </td>
    
    <td>
      <code>
        string | null
      </code>
    </td>
    
    <td>
      The customer this checkout is for, if known.
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        orderId
      </code>
    </td>
    
    <td>
      <code>
        string | null
      </code>
    </td>
    
    <td>
      Order ID, available after successful payment.
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        redirectUrlSuccess
      </code>
    </td>
    
    <td>
      <code>
        string
      </code>
    </td>
    
    <td>
      Where the customer returns on success.
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        redirectUrlCanceled
      </code>
    </td>
    
    <td>
      <code>
        string
      </code>
    </td>
    
    <td>
      Where the customer returns on cancel.
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        metadata
      </code>
    </td>
    
    <td>
      <code>
        object | null
      </code>
    </td>
    
    <td>
      Your custom key/value metadata.
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        expiresAt
      </code>
    </td>
    
    <td>
      <code>
        string | null
      </code>
    </td>
    
    <td>
      Expiration timestamp (ISO 8601).
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        createdAt
      </code>
    </td>
    
    <td>
      <code>
        string
      </code>
    </td>
    
    <td>
      Creation timestamp (ISO 8601).
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        testmode
      </code>
    </td>
    
    <td>
      <code>
        boolean
      </code>
    </td>
    
    <td>
      Whether this is a test checkout.
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        links.checkoutUrl
      </code>
    </td>
    
    <td>
      <code>
        Link
      </code>
    </td>
    
    <td>
      The hosted page to send the customer to.
    </td>
  </tr>
</tbody>
</table>

## Create a checkout

`POST /v1/checkouts`

### Required attributes

<table>
<thead>
  <tr>
    <th>
      Name
    </th>
    
    <th>
      Type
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
        products
      </code>
    </td>
    
    <td>
      <code>
        array
      </code>
    </td>
    
    <td>
      Product items to sell. Each item is <code>
        { id, quantity }
      </code>
      
      , where <code>
        id
      </code>
      
       is a <code>
        subscription_plan_…
      </code>
      
       or <code>
        one_off_product_…
      </code>
      
       id. An item may also set <code>
        price
      </code>
      
      , <code>
        trialDays
      </code>
      
       and <code>
        metadata
      </code>
      
      .
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        redirectUrlSuccess
      </code>
    </td>
    
    <td>
      <code>
        string
      </code>
    </td>
    
    <td>
      Success redirect URL.
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        redirectUrlCanceled
      </code>
    </td>
    
    <td>
      <code>
        string
      </code>
    </td>
    
    <td>
      Cancel redirect URL.
    </td>
  </tr>
</tbody>
</table>

### Optional attributes

<table>
<thead>
  <tr>
    <th>
      Name
    </th>
    
    <th>
      Type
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
        customerId
      </code>
    </td>
    
    <td>
      <code>
        string
      </code>
    </td>
    
    <td>
      Attach the checkout to an existing customer.
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        metadata
      </code>
    </td>
    
    <td>
      <code>
        object
      </code>
    </td>
    
    <td>
      Custom metadata echoed back on the checkout and resulting order.
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        locale
      </code>
    </td>
    
    <td>
      <code>
        string
      </code>
    </td>
    
    <td>
      Language of the hosted checkout: <code>
        en
      </code>
      
      , <code>
        de
      </code>
      
      , <code>
        fr
      </code>
      
      , <code>
        nl
      </code>
      
      , <code>
        es
      </code>
      
      , <code>
        it
      </code>
      
      , <code>
        pt
      </code>
      
      , <code>
        pl
      </code>
      
      , <code>
        cs
      </code>
      
      , <code>
        ca
      </code>
      
      , <code>
        da
      </code>
      
      , <code>
        el
      </code>
      
      , <code>
        fi
      </code>
      
      , <code>
        hu
      </code>
      
      , <code>
        is
      </code>
      
      , <code>
        lt
      </code>
      
      , <code>
        lv
      </code>
      
      , <code>
        nb
      </code>
      
      , <code>
        sk
      </code>
      
      , <code>
        sl
      </code>
      
      , <code>
        sv
      </code>
      
       or <code>
        tr
      </code>
      
      . Omit it to detect the shopper's language.
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        discounts
      </code>
    </td>
    
    <td>
      <code>
        CheckoutDiscount[]
      </code>
    </td>
    
    <td>
      A discount on the whole checkout, see <a href="#discounts">
        Discounts
      </a>
      
      . At most one entry for now.
    </td>
  </tr>
</tbody>
</table>

`products[].trialDays` gives a subscription plan a trial of that many days. It
must be at least `1`, and the API returns `422` when it is set on a one-off
product. Omit it or pass `null` for no trial; the SDK rejects `0` or less with a
`VatlyInvalidArgumentError` before sending the request.

Optional fields the API marks nullable, such as `metadata`, `products[].price`
and `products[].trialDays`, also accept `null`, which means the same as
omitting them. `metadata` is an object of string values: at most 50 keys, keys
up to 40 characters, values up to 500 characters. Anything else returns `422`.

```ts
const checkout = await vatly.checkouts.create({
  redirectUrlSuccess: "https://yourapp.com/success",
  redirectUrlCanceled: "https://yourapp.com/canceled",
  products: [{ id: "subscription_plan_abc123", quantity: 1 }],
  customerId: "customer_abc123",
  metadata: { signupId: "su_42" },
});

// Send the customer here:
redirect(checkout.links.checkoutUrl.href);
```

## Discounts

`discounts` takes one entry for now: `{ percentage }` or `{ amount }`, with an
optional `description` shown on the checkout and the invoice. The
`CheckoutDiscount` type allows one of `percentage` and `amount`, not both.

- `percentage` is above 0 and below 100, with at most three decimals.
- `amount` is in EUR, on the same basis as the products' prices: including taxes
on tax-inclusive products, excluding them on tax-exclusive ones. It must be
below the subtotal it discounts. A customer paying in another currency gets it
converted at checkout.

The discount is spread over the lines in proportion to their subtotals and
reduces each product's first payment only; renewals are charged the full price.
For a subscription on trial, it applies to the first paid charge after the
trial, on tax-inclusive prices too, where a fixed `amount` includes taxes.
Validation errors are keyed `discounts.0.*`, such as `discounts.0.percentage`.

```ts
const checkout = await vatly.checkouts.create({
  redirectUrlSuccess: "https://yourapp.com/success",
  redirectUrlCanceled: "https://yourapp.com/canceled",
  products: [{ id: "subscription_plan_abc123", quantity: 1 }],
  discounts: [{ percentage: 20, description: "Black Friday" }],
  // or: discounts: [{ amount: { value: "10.00", currency: "EUR" } }],
});
```

The resulting order and its lines list the discount under `discounts`; see
[Orders](/packages/javascript/orders#discounts).

## Retrieve a checkout

`GET /v1/checkouts/{checkoutId}`

```ts
const checkout = await vatly.checkouts.get("checkout_abc123");
```

## List checkouts

`GET /v1/checkouts`

```ts
const page = await vatly.checkouts.list({ limit: 25 });

for await (const checkout of vatly.checkouts.listAll()) {
  // ...
}
```
