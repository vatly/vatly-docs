# Checkouts

> Checkouts create hosted payment pages for your customers.

Checkouts create hosted payment pages for your customers. When a checkout completes successfully, an Order is created.

> **Authoritative field reference.** This page covers the common cases. The complete, canonical request/response schema — every accepted field, its type, and its validation rules — lives in the [OpenAPI spec](https://docs.vatly.com/openapi.yaml) (see the `Checkout`, `CheckoutProduct`, and `Money` schemas). When in doubt about what a field is named or whether it exists, trust the spec, not an example.

## The Checkout Resource

Below you'll find all properties for the Vatly Checkout resource.

### Properties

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
        checkout_...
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
      The status of the checkout: <code>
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
      
      .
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
      The customer ID, or <code>
        null
      </code>
      
       when the checkout has no associated customer yet.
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
      Order ID (available after successful payment).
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
        bool
      </code>
    </td>
    
    <td>
      Whether this is a test checkout.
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
  
  <tr>
    <td>
      <code>
        metadata
      </code>
    </td>
    
    <td>
      <code>
        array | null
      </code>
    </td>
    
    <td>
      Your custom metadata, string values keyed by string. <code>
        null
      </code>
      
       when none was set.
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
        string | null
      </code>
    </td>
    
    <td>
      The language the hosted checkout is presented in (<code>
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
      
      , <code>
        tr
      </code>
      
      ), echoed back as the folded language. <code>
        null
      </code>
      
       means none was specified and the checkout picks a language from the shopper's browser.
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
        links
      </code>
    </td>
    
    <td>
      <code>
        CheckoutLinks
      </code>
    </td>
    
    <td>
      Links to this checkout, the hosted checkout page (<code>
        checkoutUrl
      </code>
      
      ) and the order (<code>
        null
      </code>
      
       until there is one).
    </td>
  </tr>
</tbody>
</table>

---

## Create a checkout

`POST /v1/checkouts`

Create a new hosted checkout for your customer.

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
      An array of product items. See <a href="#product-items">
        Product items
      </a>
      
       below for the accepted per-item fields.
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
      The URL to redirect after successful payment.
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
      The URL to redirect if the customer cancels.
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
      Existing customer ID to associate with this checkout.
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        billingAddress
      </code>
    </td>
    
    <td>
      <code>
        array
      </code>
    </td>
    
    <td>
      Editable prefill for the billing address fields on the hosted checkout (<code>
        fullName
      </code>
      
      , <code>
        companyName
      </code>
      
      , <code>
        taxId
      </code>
      
      , <code>
        streetAndNumber
      </code>
      
      , <code>
        streetAdditional
      </code>
      
      , <code>
        city
      </code>
      
      , <code>
        region
      </code>
      
      , <code>
        postalCode
      </code>
      
      , <code>
        country
      </code>
      
      ). Send only these fields; Vatly will start rejecting other fields with <code>
        422
      </code>
      
      . A supplied <code>
        country
      </code>
      
       takes precedence over the shopper's IP address for determining their country. A supplied <code>
        taxId
      </code>
      
       is only a prefill, and is not registered until the buyer submits the checkout.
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
        array | null
      </code>
    </td>
    
    <td>
      Your custom metadata: string values only, at most 50 keys, keys up to 40 characters and values up to 500 characters (anything else returns <code>
        422
      </code>
      
      ). <code>
        null
      </code>
      
       is the same as leaving it out.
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
      Language to present the hosted checkout in — set this when you already know the customer's language. Accepts a bare language code (<code>
        de
      </code>
      
      ), a BCP 47 tag (<code>
        de-AT
      </code>
      
      ), or a POSIX/ISO 15897 locale (<code>
        de_DE
      </code>
      
      ); all three fold to the language. Supported: <code>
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
      
      , <code>
        tr
      </code>
      
       (anything else returns <code>
        422
      </code>
      
      ). Norwegian is served as <code>
        nb
      </code>
      
      ; <code>
        no
      </code>
      
       and <code>
        nn
      </code>
      
       fold to it. Omit (or <code>
        null
      </code>
      
      ) to detect the language from the shopper's <code>
        Accept-Language
      </code>
      
       header, falling back to English. The response echoes back the folded language.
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
        array | null
      </code>
    </td>
    
    <td>
      A discount on the whole checkout: at most one entry for now (a second returns <code>
        422
      </code>
      
      ). Each entry has a <code>
        percentage
      </code>
      
       or a fixed <code>
        amount
      </code>
      
       (a <code>
        Money
      </code>
      
       array in <code>
        EUR
      </code>
      
      ), not both, plus an optional <code>
        description
      </code>
      
      . See <a href="#discounts">
        Discounts
      </a>
      
      .
    </td>
  </tr>
</tbody>
</table>

```php
$checkout = $vatly->checkouts->create([
    'products' => [
        [
            'id' => 'subscription_plan_abc123',
            'quantity' => 1,
            'trialDays' => 14,
        ]
    ],
    'redirectUrlSuccess' => 'https://yourapp.com/success',
    'redirectUrlCanceled' => 'https://yourapp.com/canceled',
    'customerId' => 'customer_xyz789',
    'locale' => 'de', // optional; present the hosted checkout in German
    'metadata' => [
        'user_id' => '12345',
    ],
]);

echo $checkout->locale; // 'de'

// Redirect to hosted checkout
$checkoutUrl = $checkout->links->checkoutUrl->href;
```

If you want to provide your own idempotency key for this request, pass it in the optional second argument:

```php
$checkout = $vatly->checkouts->create([
    'products' => [
        [
            'id' => 'subscription_plan_abc123',
            'quantity' => 1,
        ],
    ],
    'redirectUrlSuccess' => 'https://yourapp.com/success',
    'redirectUrlCanceled' => 'https://yourapp.com/canceled',
], [
    'idempotencyKey' => 'checkout-create-123',
]);
```

If you omit `idempotencyKey`, the SDK generates an `Idempotency-Key` header automatically.

### Product items

Each entry in `products` references a product you have already created, in the [Vatly dashboard](https://my.vatly.com) or with [`oneOffProducts->create()`](/packages/php/oneoffproducts) or [`subscriptionPlans->create()`](/packages/php/subscriptionplans). The `id` is either a `one_off_product_…` or `subscription_plan_…` id.

To charge an amount other than the product's own price, set a `price` override (a `Money` array in `EUR`). To discount one product, set its own `discounts`; see [Discounts](#discounts). To start a subscription plan with a trial, set `trialDays` to at least `1`; omit it or pass `null` for no trial. A `trialDays` below `1` throws an `ApiException` before the request is sent, and a `trialDays` on a one-off product returns `422`. For the full list of accepted item fields and their validation rules, see the `CheckoutProduct` schema in the [OpenAPI spec](https://docs.vatly.com/openapi.yaml).

```php
// Override the price of a pre-configured product at checkout time.
$checkout = $vatly->checkouts->create([
    'products' => [
        [
            'id' => 'one_off_product_Vr8kQdFhSrG4Y3DnfsdqH',
            'quantity' => 2,
            'price' => [
                'value' => '49.99',
                'currency' => 'EUR',
            ],
        ],
    ],
    'redirectUrlSuccess' => 'https://yourapp.com/success',
    'redirectUrlCanceled' => 'https://yourapp.com/canceled',
]);
```

```json
{
  "id": "checkout_abc123",
  "status": "created",
  "merchantId": "merchant_xyz",
  "orderId": null,
  "testmode": false,
  "redirectUrlSuccess": "https://yourapp.com/success",
  "redirectUrlCanceled": "https://yourapp.com/canceled",
  "metadata": {"user_id": "12345"},
  "createdAt": "2024-12-14T13:32:24.000Z",
  "_links": {
    "checkoutUrl": "https://pay.vatly.com/checkout_abc123"
  }
}
```

---

### Discounts

Send `discounts` with one entry: a `percentage` (above 0 and below 100, at most three decimals) or a fixed `amount` in `EUR`, not both. An optional `description` (up to 255 characters) labels it on the checkout and the invoice. It reduces the first payment of each product only; renewals are charged the full price.

A fixed `amount` follows the products' tax basis: it excludes taxes on tax-exclusive products and includes them on tax-inclusive ones. On a subscription on trial it comes off the first payment after the trial, on tax-inclusive prices too. Validation errors are keyed by position, such as `discounts.0.percentage`.

```php
$checkout = $vatly->checkouts->create([
    'products' => [
        ['id' => 'subscription_plan_Rk5pQrSvWm8NjLhYbUcP'],
    ],
    'discounts' => [
        ['description' => 'Black Friday', 'percentage' => 20],
        // or: ['description' => 'Welcome', 'amount' => ['value' => '10.00', 'currency' => 'EUR']],
    ],
    'redirectUrlSuccess' => 'https://example.com/success',
    'redirectUrlCanceled' => 'https://example.com/canceled',
]);
```

#### A discount on one product

Each product item takes its own `discounts`, with the same shape and at most one entry. A percentage is taken of the product's line (price × quantity), and a fixed `amount` comes off the whole line, not off each unit; it must be below the line's amount, on the product's own price basis. Like a checkout discount, it reduces the product's first payment only, and a product priced at 0 cannot take one.

Product discounts apply first, and the checkout's own `discounts` then apply to what they leave: €10.00 off a €100.00 tax-exclusive product and then 10% off the checkout leaves €81.00 before tax.

```php
$checkout = $vatly->checkouts->create([
    'products' => [
        [
            'id' => 'one_off_product_Vr8kQdFhSrG4Y3DnfsdqH',
            'discounts' => [
                ['description' => 'Launch offer', 'amount' => ['value' => '10.00', 'currency' => 'EUR']],
            ],
        ],
    ],
    'discounts' => [
        ['description' => 'Black Friday', 'percentage' => 10],
    ],
    'redirectUrlSuccess' => 'https://example.com/success',
    'redirectUrlCanceled' => 'https://example.com/canceled',
]);
```

The resulting order and its lines list every discount under `discounts`; see [Discounts on the order](/packages/php/orders#discount-properties).

## Retrieve a checkout

`GET /v1/checkouts/:id`

Retrieve a checkout by its ID.

```php
$checkout = $vatly->checkouts->get('checkout_abc123');

echo $checkout->id;
echo $checkout->status;
echo $checkout->links->checkoutUrl->href;

if ($checkout->isPaid()) {
    $orderId = $checkout->orderId;
}
```

---

## List all checkouts

`GET /v1/checkouts`

Retrieve a paginated list of all your checkouts.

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
        startingAfter
      </code>
    </td>
    
    <td>
      <code>
        string
      </code>
    </td>
    
    <td>
      A cursor for pagination: return the page after this checkout ID.
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        endingBefore
      </code>
    </td>
    
    <td>
      <code>
        string
      </code>
    </td>
    
    <td>
      A cursor for pagination: return the page before this checkout ID.
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        limit
      </code>
    </td>
    
    <td>
      <code>
        integer
      </code>
    </td>
    
    <td>
      The number of checkouts to return (default: 10, max: 100).
    </td>
  </tr>
</tbody>
</table>

```php
// Get all checkouts (paginated)
$checkouts = $vatly->checkouts->page();

foreach ($checkouts as $checkout) {
    echo $checkout->id . ': ' . $checkout->status;
}

// Pass the cursors and limit in order: startingAfter, endingBefore, limit
$checkouts = $vatly->checkouts->page('checkout_last_id', null, 25);
```

---

## Checkout statuses

<table>
<thead>
  <tr>
    <th>
      Status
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
        created
      </code>
    </td>
    
    <td>
      Checkout is active, awaiting payment. It stays <code>
        created
      </code>
      
       while the buyer retries after a canceled, failed or expired payment attempt.
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        paid
      </code>
    </td>
    
    <td>
      Payment successful, order created
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        canceled
      </code>
    </td>
    
    <td>
      Customer canceled the checkout with its own cancel button. Before the rollout on 7 December 2026 a cancel on the payment provider's page also set this status.
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        failed
      </code>
    </td>
    
    <td>
      Historical only: the checkout's payment failed before the rollout on 7 December 2026. Since then a failed payment leaves the checkout <code>
        created
      </code>
      
       so the buyer can try again.
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        expired
      </code>
    </td>
    
    <td>
      Checkout expired without completion
    </td>
  </tr>
</tbody>
</table>

---

## Helper methods

The Checkout object provides convenient helper methods.

```php
$checkout->isCreated();  // true if status is 'created'
$checkout->isPaid();     // true if status is 'paid'
$checkout->isCanceled(); // true if status is 'canceled'
$checkout->isFailed();   // true if status is 'failed' (checkouts from before the rollout on 7 December 2026)
$checkout->isExpired();  // true if status is 'expired'
```
