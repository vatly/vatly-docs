# Orders

> Orders record checkout purchases and subscription renewals, including pending payments.

Orders record checkout purchases and subscription renewals, including pending payments. They carry invoice links and tax breakdowns, and let you create refunds and inspect chargebacks.

For all fields and options, see the [Orders API reference](https://docs.vatly.com/api-reference/orders). The [OpenAPI spec](https://docs.vatly.com/openapi.yaml) is also available for tooling.

## The Order resource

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
      Unique identifier (<code>
        order_…
      </code>
      
      ).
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
      The customer this order belongs to.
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
        pending
      </code>
      
      , <code>
        paid
      </code>
      
      , <code>
        canceled
      </code>
      
      , or <code>
        expired
      </code>
      
      . Payment recovery is signaled by <code>
        order.payment_failed
      </code>
      
      , not a status of that name.
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        total
      </code>
    </td>
    
    <td>
      <code>
        Money
      </code>
    </td>
    
    <td>
      Gross amount (incl. tax).
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        subtotal
      </code>
    </td>
    
    <td>
      <code>
        Money
      </code>
    </td>
    
    <td>
      Net amount (excl. tax).
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        reversedSubtotal
      </code>
    </td>
    
    <td>
      <code>
        Money
      </code>
    </td>
    
    <td>
      Net amount already reversed via refunds/chargebacks.
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        refundableSubtotal
      </code>
    </td>
    
    <td>
      <code>
        Money
      </code>
    </td>
    
    <td>
      Net amount still refundable.
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        taxSummary
      </code>
    </td>
    
    <td>
      <code>
        array
      </code>
    </td>
    
    <td>
      Per-rate tax breakdown.
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        lines
      </code>
    </td>
    
    <td>
      <code>
        OrderLine[]
      </code>
    </td>
    
    <td>
      Line items, incl. <code>
        productType
      </code>
      
       / <code>
        productId
      </code>
      
       and <code>
        relatedResources
      </code>
      
      .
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
        Discount[]
      </code>
    </td>
    
    <td>
      Every discount on the order, totalled over its lines. Empty when none.
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        invoiceNumber
      </code>
    </td>
    
    <td>
      <code>
        string | null
      </code>
    </td>
    
    <td>
      Assigned once the invoice is issued.
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        paymentMethod
      </code>
    </td>
    
    <td>
      <code>
        string | null
      </code>
    </td>
    
    <td>
      Payment method used.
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
      Custom metadata carried from the checkout.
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
      Whether this is a test order.
    </td>
  </tr>
</tbody>
</table>

### Subscription on an order line

`lines[].relatedResources.subscriptionId` names the subscription a signup, renewal or
immediate-update line belongs to. `productType` / `productId` keep their meaning: a
signup line references the plan (`subscription_plan`), a renewal or update line the
subscription (`subscription`).

- `relatedResources` is `null` on historical lines and on unrelated lines (one-off
products, billing verification, authorization minimums). Older payloads may omit it.
- `subscriptionId` is `null` on a signup line while its subscription is not yet
available. A later `orders.get` returns the ID once it is.
- An ID is not proof of activation or entitlement. Retrieve the subscription and check
its status before granting access.

```ts
// For a paid checkout, use checkout.orderId.
const order = await vatly.orders.get("order_abc123");
for (const line of order.lines) {
  const subscriptionId = line.relatedResources?.subscriptionId; // string | null | undefined
  if (subscriptionId) {
    const subscription = await vatly.subscriptions.get(subscriptionId);
  }
}
```

### Discounts

`order.discounts` lists each discount once, with the amount it takes off all
lines together. `lines[].discounts` holds each line's share, matched to the
order's entry by `id`. Both are empty arrays when there is no discount, also in
`order.*` webhooks.

- `amount` always excludes taxes, like `subtotal`, also when the products' prices
include them: €10.00 off a €121.00 price at a 21% tax rate reads `8.26`.
- A line's `subtotal`, `taxes` and `total` are already net of its discounts;
`basePrice` is the unit price before discounts.
- `discountType` is `percentage` or `fixed_amount`, but more values may be
added. The `DiscountType` type accepts any string, so handle an unknown value.
- `percentage` is a decimal string such as `"20.00"`, `null` for a
`fixed_amount` discount.
- `id` names this application on this order, not a reusable coupon. `id` and
`discountType` are `null` only on discounts applied before they were recorded.

```ts
for (const discount of order.discounts) {
  switch (discount.discountType) {
    case "percentage":
      console.log(`${discount.percentage}% off: ${discount.amount.value}`);
      break;
    case "fixed_amount":
      console.log(`${discount.amount.value} off`);
      break;
    default:
      console.log(`Discount of ${discount.amount.value}`);
  }
}
```

## Retrieve an order

`GET /v1/orders/{orderId}`

```ts
const order = await vatly.orders.get("order_abc123");
console.log(order.total.value, order.total.currency);
```

## List orders

`GET /v1/orders`

```ts
const page = await vatly.orders.list({ limit: 25 });

for await (const order of vatly.orders.listAll()) {
  // ...
}
```

## Invoice update link (hosted)

`POST /v1/orders/{orderId}/invoice-update-link`

Returns a hosted link, valid for 72 hours, where the customer can correct the
name, company name, street, city, region and note on their invoice. The VAT
number, postal code and country can't be changed there.

```ts
const link = await vatly.orders.createInvoiceUpdateLink("order_abc123");
redirect(link.href);
```

## Refunds on an order

Refunds are created against the order they belong to.

```ts
// Partial refund of specific items:
const refund = await vatly.orders.createRefund("order_abc123", {
  items: [
    { itemId: "order_item_abc123", amount: { value: "15.00", currency: "EUR" } },
  ],
});

// Full refund of the entire order:
const full = await vatly.orders.createFullRefund("order_abc123");

// List / get / cancel:
const page = await vatly.orders.listRefunds("order_abc123", { limit: 10 });
for await (const r of vatly.orders.listAllRefunds("order_abc123")) {
  // ...
}
const one = await vatly.orders.getRefund("order_abc123", "refund_abc123");
await vatly.orders.cancelRefund("order_abc123", "refund_abc123"); // only while pending
```

See [Refunds](/packages/javascript/refunds) for the top-level refund endpoints.

## Chargebacks on an order

```ts
const page = await vatly.orders.listChargebacks("order_abc123");
const chargeback = await vatly.orders.getChargeback("order_abc123", "chargeback_abc123");
```

See [Chargebacks](/packages/javascript/chargebacks) for the top-level chargeback endpoints.
