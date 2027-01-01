# Orders

> On this page, we'll dive into the different order endpoints you can use to manage orders programmatically.

## The order model

The order model contains all the information about your orders, including the order details, customer information, line items, and tax information.

A refund or chargeback creates a credit note order, which carries negative `total`, `subtotal`, line, tax and discount amounts, such as `"-39.00"`. Amounts you send in a request are never negative.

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
      Unique identifier for the order (starts with <code>
        order_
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
      The resource type. Always <code>
        order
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
      ID of the customer who made this purchase. Always present, but <code>
        null
      </code>
      
       for orders with no associated customer.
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
      Whether this order is in test mode.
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
      Arbitrary key-value metadata for your application.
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
      Payment method used for this order (e.g., <code>
        ideal
      </code>
      
      , <code>
        creditcard
      </code>
      
      , <code>
        bancontact
      </code>
      
      , <code>
        paypal
      </code>
      
      ).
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
      The current status of the order. Can be <code>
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
      
      .
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        cancellationReason
      </code>
    </td>
    
    <td>
      <code>
        string | null
      </code>
    </td>
    
    <td>
      Why the order was canceled. <code>
        null
      </code>
      
       unless <code>
        status
      </code>
      
       is <code>
        canceled
      </code>
      
      , and <code>
        null
      </code>
      
       for orders canceled before this field existed. <code>
        payment_failure
      </code>
      
       means payment recovery was exhausted. <code>
        subscription_canceled
      </code>
      
       means all subscriptions billed by this unstarted renewal order ended. Payments already submitted to the provider are not canceled by ending the subscription.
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
      Invoice number for this order (assigned after payment).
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
      Total amount including taxes. A Money object with <code>
        value
      </code>
      
       (decimal string) and <code>
        currency
      </code>
      
       (ISO 4217 code).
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
      Subtotal amount before taxes.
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
      Amount of the captured payment already returned to the customer, before taxes, via refund or chargeback (settled).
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
      Remaining amount that can still be refunded, before taxes. Always zero for an order that is not a sale (any order type other than <code>
        checkout_order
      </code>
      
       and <code>
        mandated_order
      </code>
      
      , such as a payment-method authorization or a verification charge), because such orders cannot be refunded.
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
      Tax breakdown by rate. Each item contains a <code>
        taxRate
      </code>
      
       object (<code>
        name
      </code>
      
      , <code>
        percentage
      </code>
      
      , <code>
        taxablePercentage
      </code>
      
      ) and an <code>
        amount
      </code>
      
       Money object.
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
        array
      </code>
    </td>
    
    <td>
      Array of line items in this order. See OrderLine properties below.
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
        array
      </code>
    </td>
    
    <td>
      Every discount on the order, each listed once with the amount it takes off all lines added up, in the order it first appears on the lines. Empty when the order has no discount. Match an entry to its share on each line by <code>
        id
      </code>
      
      . See Discount properties below.
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        customerDetails
      </code>
    </td>
    
    <td>
      <code>
        BillingDetails
      </code>
    </td>
    
    <td>
      Customer billing details (buyer). Includes <code>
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
      
      , and <code>
        email
      </code>
      
      .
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
      When this order was created (ISO 8601 format).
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
        object
      </code>
    </td>
    
    <td>
      HATEOAS links to related resources. Contains <code>
        self
      </code>
      
      , <code>
        customer
      </code>
      
       (<code>
        null
      </code>
      
       for orders without a customer) and <code>
        customerInvoice
      </code>
      
      , the invoice in the customer portal (<code>
        text/html
      </code>
      
      ). On a refund or chargeback order, <code>
        customerInvoice
      </code>
      
       opens the credit note. The link is signed and expires after 72 hours; the customer can request a new one from the page.
    </td>
  </tr>
</tbody>
</table>

### OrderLine Properties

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
      Unique identifier for this line item (starts with <code>
        order_item_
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
      The resource type. Always <code>
        orderline
      </code>
      
      .
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        description
      </code>
    </td>
    
    <td>
      <code>
        string
      </code>
    </td>
    
    <td>
      Description of the item.
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        quantity
      </code>
    </td>
    
    <td>
      <code>
        integer
      </code>
    </td>
    
    <td>
      Number of units.
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        basePrice
      </code>
    </td>
    
    <td>
      <code>
        Money
      </code>
    </td>
    
    <td>
      Price per unit before discounts, on the product's tax basis: excluding taxes for tax-exclusive products, including them for tax-inclusive products.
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
      Total price including taxes, after discounts (subtotal + taxes).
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
      Subtotal excluding taxes, after discounts.
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        taxes
      </code>
    </td>
    
    <td>
      <code>
        array
      </code>
    </td>
    
    <td>
      Tax breakdown by rate for this line. Each item contains a <code>
        taxRate
      </code>
      
       object and an <code>
        amount
      </code>
      
       Money object.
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
        array
      </code>
    </td>
    
    <td>
      This line's share of each discount, in the order they apply. Empty when the line has no discount. <code>
        subtotal
      </code>
      
      , <code>
        taxes
      </code>
      
       and <code>
        total
      </code>
      
       are already net of these discounts. See Discount properties below.
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        productType
      </code>
    </td>
    
    <td>
      <code>
        string | null
      </code>
    </td>
    
    <td>
      The product type this line links to. One of <code>
        one_off_product
      </code>
      
      , <code>
        subscription_plan
      </code>
      
      , <code>
        subscription
      </code>
      
      , <code>
        billing_details_verification
      </code>
      
      , <code>
        auth_request_product
      </code>
      
      , or <code>
        null
      </code>
      
       when the line has no product link.
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        productId
      </code>
    </td>
    
    <td>
      <code>
        string | null
      </code>
    </td>
    
    <td>
      The linked product's id (e.g. <code>
        subscription_...
      </code>
      
       for a <code>
        subscription
      </code>
      
       line). <code>
        null
      </code>
      
       when the line has no product link.
    </td>
  </tr>
</tbody>
</table>

### Discount Properties

A discount applied to an order, as listed under the order's and each line's `discounts`. Discounts are set when [creating a checkout](/api-reference/checkouts#discounts). Amounts exclude VAT; the line's `taxes` already reflect the discount.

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
        string | null
      </code>
    </td>
    
    <td>
      Identifies this discount on this order. Every line's share of a discount and the order's entry for it carry the same id. It names one application, not a reusable coupon: every order, and every subscription renewal, gets new ids. <code>
        null
      </code>
      
       only on discounts applied before ids were introduced.
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        description
      </code>
    </td>
    
    <td>
      <code>
        string | null
      </code>
    </td>
    
    <td>
      The label sent with the discount, if any.
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        discountType
      </code>
    </td>
    
    <td>
      <code>
        string | null
      </code>
    </td>
    
    <td>
      How the discount is defined: <code>
        percentage
      </code>
      
       or <code>
        fixed_amount
      </code>
      
      . More values may be added; treat an unknown value as a discount of an unknown kind. <code>
        null
      </code>
      
       only on discounts applied before it was recorded.
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        percentage
      </code>
    </td>
    
    <td>
      <code>
        string | null
      </code>
    </td>
    
    <td>
      The percentage taken off, as a decimal string (e.g. <code>
        "20.00"
      </code>
      
      ), for a <code>
        percentage
      </code>
      
       discount. <code>
        null
      </code>
      
       for a <code>
        fixed_amount
      </code>
      
       discount.
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        amount
      </code>
    </td>
    
    <td>
      <code>
        Money
      </code>
    </td>
    
    <td>
      The amount taken off, excluding VAT, also when the products' prices include VAT: €10.00 off a €121.00 price at 21% reads <code>
        8.26
      </code>
      
      .
    </td>
  </tr>
</tbody>
</table>

---

## List all orders

`GET /v1/orders`

This endpoint allows you to retrieve a paginated list of all your orders. By default, a maximum of ten orders are shown per page.

### Optional parameters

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
        limit
      </code>
    </td>
    
    <td>
      <code>
        integer
      </code>
    </td>
    
    <td>
      The number of orders to return (default: 10, max: 100).
    </td>
  </tr>
  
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
      A cursor for use in pagination. Returns results after this order ID.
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
      A cursor for use in pagination. Returns results before this order ID.
    </td>
  </tr>
</tbody>
</table>

<code-group sync="api">

```bash [cURL]
curl -G https://api.vatly.com/v1/orders \
  -H "Authorization: Bearer live_your_api_key_here" \
  -d limit=10
```

```php [PHP]
$vatly = new \Vatly\API\VatlyApiClient();
$vatly->setApiKey('live_your_api_key_here');

$orders = $vatly->orders->page();
```

```json [Response]
{
  "data": [
    {
      "id": "order_Hn5xWqVfKm8RjTgYbUcP",
      "resource": "order",
      "customerId": "customer_Xk9pQrSvWm4NjLhYbUcP",
      "testmode": false,
      "metadata": {},
      "paymentMethod": "ideal",
      "status": "paid",
      "cancellationReason": null,
      "invoiceNumber": "INV-2024-0001",
      "total": {
        "value": "35.09",
        "currency": "EUR"
      },
      "subtotal": {
        "value": "29.00",
        "currency": "EUR"
      },
      "reversedSubtotal": {
        "value": "0.00",
        "currency": "EUR"
      },
      "refundableSubtotal": {
        "value": "29.00",
        "currency": "EUR"
      },
      "taxSummary": [
        {
          "taxRate": {
            "name": "VAT",
            "percentage": 21,
            "taxablePercentage": 100
          },
          "amount": {
            "value": "6.09",
            "currency": "EUR"
          }
        }
      ],
      "lines": [
        {
          "id": "order_item_Mn6xBtPvKw2RjTgYcZaE",
          "resource": "orderline",
          "description": "Pro Monthly Subscription",
          "quantity": 1,
          "basePrice": {
            "value": "29.00",
            "currency": "EUR"
          },
          "total": {
            "value": "35.09",
            "currency": "EUR"
          },
          "subtotal": {
            "value": "29.00",
            "currency": "EUR"
          },
          "taxes": [
            {
              "taxRate": {
                "name": "VAT",
                "percentage": 21,
                "taxablePercentage": 100
              },
              "amount": {
                "value": "6.09",
                "currency": "EUR"
              }
            }
          ],
          "discounts": [],
          "productType": "subscription",
          "productId": "subscription_Qp7mNvBxKw3RjTgYcZaE"
        }
      ],
      "discounts": [],
      "customerDetails": {
        "fullName": "John Doe",
        "companyName": "Acme Corp",
        "taxId": null,
        "streetAndNumber": "123 Main Street",
        "streetAdditional": null,
        "city": "Berlin",
        "region": null,
        "postalCode": "10115",
        "country": "DE",
        "email": "john@acme.com"
      },
      "createdAt": "2024-01-15T10:30:00Z",
      "links": {
        "self": {
          "href": "https://api.vatly.com/v1/orders/order_Hn5xWqVfKm8RjTgYbUcP",
          "type": "application/json"
        },
        "customer": {
          "href": "https://api.vatly.com/v1/customers/customer_Xk9pQrSvWm4NjLhYbUcP",
          "type": "application/json"
        }
      }
    }
  ],
  "count": 1,
  "links": {
    "self": {
      "href": "https://api.vatly.com/v1/orders",
      "type": "application/json"
    },
    "next": null,
    "prev": null
  }
}
```

</code-group>

---

## List customer orders

`GET /v1/customers/:customerId/orders`

This endpoint allows you to retrieve a paginated list of a customer's orders, newest first. Orders in every status are included. An unknown customer ID returns an empty list.

### Parameters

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
      The unique identifier of the customer.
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
      The number of orders to return (default: 10, max: 100).
    </td>
  </tr>
  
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
      A cursor for use in pagination. Returns results after this order ID.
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
      A cursor for use in pagination. Returns results before this order ID.
    </td>
  </tr>
</tbody>
</table>

<code-group sync="api">

```bash [cURL]
curl -G https://api.vatly.com/v1/customers/customer_Xk9pQrSvWm4NjLhYbUcP/orders \
  -H "Authorization: Bearer live_your_api_key_here" \
  -d limit=10
```

```json [Response]
{
  "data": [
    {
      "id": "order_Hn5xWqVfKm8RjTgYbUcP",
      "resource": "order",
      "customerId": "customer_Xk9pQrSvWm4NjLhYbUcP",
      "testmode": false,
      "metadata": {},
      "paymentMethod": "ideal",
      "status": "paid",
      "cancellationReason": null,
      "invoiceNumber": "INV-2024-0001",
      "total": {
        "value": "35.09",
        "currency": "EUR"
      },
      "subtotal": {
        "value": "29.00",
        "currency": "EUR"
      },
      "reversedSubtotal": {
        "value": "0.00",
        "currency": "EUR"
      },
      "refundableSubtotal": {
        "value": "29.00",
        "currency": "EUR"
      },
      "taxSummary": [
        {
          "taxRate": {
            "name": "VAT",
            "percentage": 21,
            "taxablePercentage": 100
          },
          "amount": {
            "value": "6.09",
            "currency": "EUR"
          }
        }
      ],
      "lines": [
        {
          "id": "order_item_Mn6xBtPvKw2RjTgYcZaE",
          "resource": "orderline",
          "description": "Pro Monthly Subscription",
          "quantity": 1,
          "basePrice": {
            "value": "29.00",
            "currency": "EUR"
          },
          "total": {
            "value": "35.09",
            "currency": "EUR"
          },
          "subtotal": {
            "value": "29.00",
            "currency": "EUR"
          },
          "taxes": [
            {
              "taxRate": {
                "name": "VAT",
                "percentage": 21,
                "taxablePercentage": 100
              },
              "amount": {
                "value": "6.09",
                "currency": "EUR"
              }
            }
          ],
          "discounts": [],
          "productType": "subscription",
          "productId": "subscription_Qp7mNvBxKw3RjTgYcZaE"
        }
      ],
      "discounts": [],
      "customerDetails": {
        "fullName": "John Doe",
        "companyName": "Acme Corp",
        "taxId": null,
        "streetAndNumber": "123 Main Street",
        "streetAdditional": null,
        "city": "Berlin",
        "region": null,
        "postalCode": "10115",
        "country": "DE",
        "email": "john@acme.com"
      },
      "createdAt": "2024-01-15T10:30:00Z",
      "links": {
        "self": {
          "href": "https://api.vatly.com/v1/orders/order_Hn5xWqVfKm8RjTgYbUcP",
          "type": "application/json"
        },
        "customer": {
          "href": "https://api.vatly.com/v1/customers/customer_Xk9pQrSvWm4NjLhYbUcP",
          "type": "application/json"
        }
      }
    }
  ],
  "count": 1,
  "links": {
    "self": {
      "href": "https://api.vatly.com/v1/customers/customer_Xk9pQrSvWm4NjLhYbUcP/orders",
      "type": "application/json"
    },
    "next": null,
    "prev": null
  }
}
```

</code-group>

---

## Get an order

`GET /v1/orders/:orderId`

This endpoint allows you to retrieve a specific order by its ID.

### Parameters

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
        orderId
      </code>
    </td>
    
    <td>
      <code>
        string
      </code>
    </td>
    
    <td>
      The unique identifier of the order.
    </td>
  </tr>
</tbody>
</table>

<code-group sync="api">

```bash [cURL]
curl https://api.vatly.com/v1/orders/order_Hn5xWqVfKm8RjTgYbUcP \
  -H "Authorization: Bearer live_your_api_key_here"
```

```php [PHP]
$vatly = new \Vatly\API\VatlyApiClient();
$vatly->setApiKey('live_your_api_key_here');

$order = $vatly->orders->get('order_Hn5xWqVfKm8RjTgYbUcP');
```

```json [Response]
{
  "id": "order_Hn5xWqVfKm8RjTgYbUcP",
  "resource": "order",
  "customerId": "customer_Xk9pQrSvWm4NjLhYbUcP",
  "testmode": false,
  "metadata": {},
  "paymentMethod": "ideal",
  "status": "paid",
  "cancellationReason": null,
  "invoiceNumber": "INV-2024-0001",
  "total": {
    "value": "35.09",
    "currency": "EUR"
  },
  "subtotal": {
    "value": "29.00",
    "currency": "EUR"
  },
  "reversedSubtotal": {
    "value": "0.00",
    "currency": "EUR"
  },
  "refundableSubtotal": {
    "value": "29.00",
    "currency": "EUR"
  },
  "taxSummary": [
    {
      "taxRate": {
        "name": "VAT",
        "percentage": 21,
        "taxablePercentage": 100
      },
      "amount": {
        "value": "6.09",
        "currency": "EUR"
      }
    }
  ],
  "lines": [
    {
      "id": "order_item_Jk4pQrSvWm8NjLhYbUcP",
      "resource": "orderline",
      "description": "Pro Monthly Subscription",
      "quantity": 1,
      "basePrice": {
        "value": "29.00",
        "currency": "EUR"
      },
      "total": {
        "value": "35.09",
        "currency": "EUR"
      },
      "subtotal": {
        "value": "29.00",
        "currency": "EUR"
      },
      "taxes": [
        {
          "taxRate": {
            "name": "VAT",
            "percentage": 21,
            "taxablePercentage": 100
          },
          "amount": {
            "value": "6.09",
            "currency": "EUR"
          }
        }
      ],
      "discounts": [],
      "productType": "subscription",
      "productId": "subscription_Jk4pQrSvWm8NjLhYbUcP"
    }
  ],
  "discounts": [],
  "customerDetails": {
    "fullName": "John Doe",
    "companyName": "Acme Corp",
    "taxId": null,
    "streetAndNumber": "123 Main Street",
    "streetAdditional": null,
    "city": "Berlin",
    "region": null,
    "postalCode": "10115",
    "country": "DE",
    "email": "john@acme.com"
  },
  "createdAt": "2024-01-15T10:30:00Z",
  "links": {
    "self": {
      "href": "https://api.vatly.com/v1/orders/order_Hn5xWqVfKm8RjTgYbUcP",
      "type": "application/json"
    },
    "customer": {
      "href": "https://api.vatly.com/v1/customers/customer_Xk9pQrSvWm4NjLhYbUcP",
      "type": "application/json"
    },
    "customerInvoice": {
      "href": "https://vatly.com/invoices/order_Hn5xWqVfKm8RjTgYbUcP",
      "type": "text/html"
    }
  }
}
```

</code-group>

---

## Create invoice update link

`POST /v1/orders/:orderId/invoice-update-link`

Creates a signed link to this order's invoice page, where the billing details printed on the invoice can be corrected: name, company name, street, city and region, and the invoice note. It does not change the VAT number, postal code or country, which decide the tax charged. The link is valid for 72 hours. While your account is suspended, it opens the invoice read-only.

### Parameters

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
        orderId
      </code>
    </td>
    
    <td>
      <code>
        string
      </code>
    </td>
    
    <td>
      The unique identifier of the order.
    </td>
  </tr>
</tbody>
</table>

<code-group sync="api">

```bash [cURL]
curl -X POST https://api.vatly.com/v1/orders/order_Hn5xWqVfKm8RjTgYbUcP/invoice-update-link \
  -H "Authorization: Bearer live_your_api_key_here"
```

```php [PHP]
$vatly = new \Vatly\API\VatlyApiClient();
$vatly->setApiKey('live_your_api_key_here');

$link = $vatly->orders->createInvoiceUpdateLink('order_Hn5xWqVfKm8RjTgYbUcP');
```

```json [Response]
{
  "href": "https://billing.vatly.com/invoices/order_Hn5xWqVfKm8RjTgYbUcP?editable=1&expires=1767225600&grant=merchant&signature=3f6c0b9e...",
  "type": "text/html"
}
```

</code-group>
