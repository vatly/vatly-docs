# Subscriptions

> On this page, we'll dive into the different subscription endpoints you can use to manage subscriptions programmatically.

## The Subscription API Resource

The subscription model contains all the information about recurring billing relationships with customers.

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
      Unique identifier for the subscription (starts with <code>
        subscription_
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
        subscription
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
        string
      </code>
    </td>
    
    <td>
      ID of the customer who owns this subscription.
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        subscriptionPlanId
      </code>
    </td>
    
    <td>
      <code>
        string
      </code>
    </td>
    
    <td>
      ID of the subscription plan this subscription is based on (starts with <code>
        subscription_plan_
      </code>
      
      ).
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
      Whether this resource is in test mode.
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        name
      </code>
    </td>
    
    <td>
      <code>
        string
      </code>
    </td>
    
    <td>
      The name for the subscription (from the plan).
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
      The description for the subscription.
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
        object
      </code>
    </td>
    
    <td>
      The customer billing address for the subscription. Includes <code>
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
      
      , and <code>
        country
      </code>
      
      .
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
      The base price per billing cycle before taxes. A Money object with <code>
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
        quantity
      </code>
    </td>
    
    <td>
      <code>
        integer
      </code>
    </td>
    
    <td>
      The quantity for the subscription (e.g., number of seats).
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        interval
      </code>
    </td>
    
    <td>
      <code>
        string
      </code>
    </td>
    
    <td>
      The billing interval: <code>
        month
      </code>
      
       or <code>
        year
      </code>
      
      . A subscription on a plan created earlier on another interval may still return <code>
        day
      </code>
      
       or <code>
        week
      </code>
      
      .
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        intervalCount
      </code>
    </td>
    
    <td>
      <code>
        integer
      </code>
    </td>
    
    <td>
      The interval count. Always <code>
        1
      </code>
      
       for new plans; a subscription on an older plan may return a higher value, such as <code>
        3
      </code>
      
       for charging every 3 months.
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
      The status for the subscription. Can be <code>
        created
      </code>
      
      , <code>
        trial
      </code>
      
      , <code>
        active
      </code>
      
      , <code>
        canceled
      </code>
      
      , <code>
        on_grace_period
      </code>
      
      , or <code>
        paused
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
      Why the subscription was canceled. Can be <code>
        payment_failure
      </code>
      
       (payment recovery was exhausted after failed renewals), <code>
        merchant_request
      </code>
      
       (the merchant canceled the subscription), or <code>
        customer_request
      </code>
      
       (the customer canceled from the self-service portal). Null unless a cancellation has been requested.
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        mandate
      </code>
    </td>
    
    <td>
      <code>
        object | null
      </code>
    </td>
    
    <td>
      The payment method (mandate) on file. Contains <code>
        method
      </code>
      
       (e.g. <code>
        card
      </code>
      
      , <code>
        sepa_debit
      </code>
      
      , <code>
        paypal
      </code>
      
      , <code>
        bacs_debit
      </code>
      
      ) and <code>
        maskedIdentifier
      </code>
      
       (e.g. the last 4 digits). Null if no mandate is set.
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        startedAt
      </code>
    </td>
    
    <td>
      <code>
        string | null
      </code>
    </td>
    
    <td>
      When the subscription started (ISO 8601 format).
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        endedAt
      </code>
    </td>
    
    <td>
      <code>
        string | null
      </code>
    </td>
    
    <td>
      When the subscription actually ended (ISO 8601 format). Stays <code>
        null
      </code>
      
       during a cancellation grace period; it is only set once the subscription has fully ended.
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        canceledAt
      </code>
    </td>
    
    <td>
      <code>
        string | null
      </code>
    </td>
    
    <td>
      When the subscription was canceled (ISO 8601 format). Set while in <code>
        on_grace_period
      </code>
      
      , and cleared again if the subscription is resumed. Null if not canceled.
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        renewedAt
      </code>
    </td>
    
    <td>
      <code>
        string | null
      </code>
    </td>
    
    <td>
      When the subscription was last renewed (ISO 8601 format).
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        renewedUntil
      </code>
    </td>
    
    <td>
      <code>
        string | null
      </code>
    </td>
    
    <td>
      End of the last paid billing period (ISO 8601 format). Set from the start for a subscription without a trial, since the checkout pays the first period. Null during a trial, and after an immediate change of interval or billing date that starts a new period before it and ends that period on another date, until the next paid renewal.
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        nextRenewalAt
      </code>
    </td>
    
    <td>
      <code>
        string | null
      </code>
    </td>
    
    <td>
      When the next renewal will be attempted (ISO 8601 format). Null if subscription is canceled or ended.
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        trialUntil
      </code>
    </td>
    
    <td>
      <code>
        string | null
      </code>
    </td>
    
    <td>
      When the trial period ends (ISO 8601 format). Null if not in trial or trial has ended.
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        scheduledUpdate
      </code>
    </td>
    
    <td>
      <code>
        object | null
      </code>
    </td>
    
    <td>
      The target values for a plan/price/quantity change scheduled to take effect at the subscription's next billing cycle, set by an <a href="#update-a-subscription">
        update
      </a>
      
       with <code>
        applyImmediately: false
      </code>
      
      . The rest of the resource reflects the subscription's <em>
        current
      </em>
      
       state; <code>
        scheduledUpdate
      </code>
      
       is what it will become. Contains <code>
        subscriptionPlanId
      </code>
      
      , <code>
        name
      </code>
      
      , <code>
        description
      </code>
      
      , <code>
        basePrice
      </code>
      
      , <code>
        quantity
      </code>
      
      , <code>
        interval
      </code>
      
      , <code>
        intervalCount
      </code>
      
      , and <code>
        effectiveAt
      </code>
      
       (the next renewal date when the change applies, or <code>
        null
      </code>
      
       if there is no scheduled renewal). Null when nothing is pending. This is the authoritative way to reconcile a pending change: always present on the resource, so you don't need to rely on the <code>
        subscription.update_scheduled
      </code>
      
       webhook. Cleared when the change is applied at renewal, and when it is discarded because the subscription was canceled before that renewal. For a consumer whose paid term longer than a month ends at that renewal, it shows monthly billing at the agreed monthly price, not the raw scheduled price and interval.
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
      
       and <code>
        customer
      </code>
      
       links.
    </td>
  </tr>
</tbody>
</table>

---

## List all subscriptions

`GET /v1/subscriptions`

This endpoint allows you to retrieve a paginated list of all subscriptions across your account.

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
        limit
      </code>
    </td>
    
    <td>
      <code>
        integer
      </code>
    </td>
    
    <td>
      The number of subscriptions to return (default: 10, max: 100).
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
      A cursor for use in pagination. Returns results after this subscription ID.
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
      A cursor for use in pagination. Returns results before this subscription ID.
    </td>
  </tr>
</tbody>
</table>

<code-group sync="api">

```bash [cURL]
curl -G https://api.vatly.com/v1/subscriptions \
  -H "Authorization: Bearer live_your_api_key_here" \
  -d limit=10
```

```php [PHP]
$vatly = new \Vatly\API\VatlyApiClient();
$vatly->setApiKey('live_your_api_key_here');

$subscriptions = $vatly->subscriptions->page();
```

```json [Response]
{
  "data": [
    {
      "id": "subscription_Lp3mNvBxKw7RjTgYcZaE",
      "resource": "subscription",
      "customerId": "customer_Lp3mNvBxKw7RjTgYcZaE",
      "subscriptionPlanId": "subscription_plan_Rk5pQrSvWm8NjLhYbUcP",
      "testmode": false,
      "name": "Pro Monthly",
      "description": "Full access to all Pro features",
      "billingAddress": {
        "fullName": "John Doe",
        "companyName": "Acme Corp",
        "taxId": null,
        "streetAndNumber": "123 Main Street",
        "streetAdditional": null,
        "city": "Berlin",
        "region": null,
        "postalCode": "10115",
        "country": "DE"
      },
      "basePrice": {
        "value": "29.00",
        "currency": "EUR"
      },
      "quantity": 1,
      "interval": "month",
      "intervalCount": 1,
      "status": "active",
      "cancellationReason": null,
      "mandate": {
        "method": "card",
        "maskedIdentifier": "4242"
      },
      "startedAt": "2024-01-15T10:30:00Z",
      "endedAt": null,
      "canceledAt": null,
      "renewedAt": "2024-02-15T10:30:00Z",
      "renewedUntil": "2024-03-15T10:30:00Z",
      "nextRenewalAt": "2024-03-15T10:30:00Z",
      "trialUntil": null,
      "scheduledUpdate": null,
      "links": {
        "self": {
          "href": "https://api.vatly.com/v1/subscriptions/subscription_Lp3mNvBxKw7RjTgYcZaE",
          "type": "application/json"
        },
        "customer": {
          "href": "https://api.vatly.com/v1/customers/customer_Lp3mNvBxKw7RjTgYcZaE",
          "type": "application/json"
        }
      }
    },
    {
      "id": "subscription_Wt5mNvBxKw7YcZaEjLhR",
      "resource": "subscription",
      "customerId": "customer_Mn6xBtPvKw2RjTgYcZaE",
      "subscriptionPlanId": "subscription_plan_Wt5mNvBxKw7YcZaEjLhR",
      "testmode": false,
      "name": "Enterprise Yearly",
      "description": "Enterprise features with priority support",
      "billingAddress": {
        "fullName": "Jane Smith",
        "companyName": "TechCorp Ltd",
        "taxId": "GB123456789",
        "streetAndNumber": "456 Tech Lane",
        "streetAdditional": null,
        "city": "London",
        "region": null,
        "postalCode": "EC1A 1BB",
        "country": "GB"
      },
      "basePrice": {
        "value": "990.00",
        "currency": "EUR"
      },
      "quantity": 5,
      "interval": "year",
      "intervalCount": 1,
      "status": "active",
      "cancellationReason": null,
      "mandate": {
        "method": "sepa_debit",
        "maskedIdentifier": "3000"
      },
      "startedAt": "2024-01-01T00:00:00Z",
      "endedAt": null,
      "canceledAt": null,
      "renewedAt": "2024-01-01T00:00:00Z",
      "renewedUntil": "2025-01-01T00:00:00Z",
      "nextRenewalAt": "2025-01-01T00:00:00Z",
      "trialUntil": null,
      "scheduledUpdate": null,
      "links": {
        "self": {
          "href": "https://api.vatly.com/v1/subscriptions/subscription_Wt5mNvBxKw7YcZaEjLhR",
          "type": "application/json"
        },
        "customer": {
          "href": "https://api.vatly.com/v1/customers/customer_Mn6xBtPvKw2RjTgYcZaE",
          "type": "application/json"
        }
      }
    }
  ],
  "count": 2,
  "links": {
    "self": {
      "href": "https://api.vatly.com/v1/subscriptions",
      "type": "application/json"
    },
    "next": null,
    "prev": null
  }
}
```

</code-group>

---

## Get a subscription

`GET /v1/subscriptions/:id`

This endpoint allows you to retrieve a specific subscription by its ID.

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
        subscriptionId
      </code>
    </td>
    
    <td>
      <code>
        string
      </code>
    </td>
    
    <td>
      The unique identifier of the subscription.
    </td>
  </tr>
</tbody>
</table>

<code-group sync="api">

```bash [cURL]
curl https://api.vatly.com/v1/subscriptions/subscription_Lp3mNvBxKw7RjTgYcZaE \
  -H "Authorization: Bearer live_your_api_key_here"
```

```php [PHP]
$vatly = new \Vatly\API\VatlyApiClient();
$vatly->setApiKey('live_your_api_key_here');

$subscription = $vatly->subscriptions->get('subscription_Lp3mNvBxKw7RjTgYcZaE');
```

```json [Response]
{
  "id": "subscription_Lp3mNvBxKw7RjTgYcZaE",
  "resource": "subscription",
  "customerId": "customer_Lp3mNvBxKw7RjTgYcZaE",
  "subscriptionPlanId": "subscription_plan_Rk5pQrSvWm8NjLhYbUcP",
  "testmode": false,
  "name": "Pro Monthly",
  "description": "Full access to all Pro features",
  "billingAddress": {
    "fullName": "John Doe",
    "companyName": "Acme Corp",
    "taxId": null,
    "streetAndNumber": "123 Main Street",
    "streetAdditional": null,
    "city": "Berlin",
    "region": null,
    "postalCode": "10115",
    "country": "DE"
  },
  "basePrice": {
    "value": "29.00",
    "currency": "EUR"
  },
  "quantity": 1,
  "interval": "month",
  "intervalCount": 1,
  "status": "active",
  "cancellationReason": null,
  "mandate": {
    "method": "card",
    "maskedIdentifier": "4242"
  },
  "startedAt": "2024-01-15T10:30:00Z",
  "endedAt": null,
  "canceledAt": null,
  "renewedAt": "2024-02-15T10:30:00Z",
  "renewedUntil": "2024-03-15T10:30:00Z",
  "nextRenewalAt": "2024-03-15T10:30:00Z",
  "trialUntil": null,
  "scheduledUpdate": null,
  "links": {
    "self": {
      "href": "https://api.vatly.com/v1/subscriptions/subscription_Lp3mNvBxKw7RjTgYcZaE",
      "type": "application/json"
    },
    "customer": {
      "href": "https://api.vatly.com/v1/customers/customer_Lp3mNvBxKw7RjTgYcZaE",
      "type": "application/json"
    }
  }
}
```

</code-group>

---

## List customer subscriptions

`GET /v1/customers/:customerId/subscriptions`

This endpoint allows you to retrieve a paginated list of all subscriptions for a specific customer.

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
      The number of subscriptions to return (default: 10, max: 100).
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
      A cursor for use in pagination. Returns results after this subscription ID.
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
      A cursor for use in pagination. Returns results before this subscription ID.
    </td>
  </tr>
</tbody>
</table>

<code-group sync="api">

```bash [cURL]
curl -G https://api.vatly.com/v1/customers/customer_Lp3mNvBxKw7RjTgYcZaE/subscriptions \
  -H "Authorization: Bearer live_your_api_key_here" \
  -d limit=10
```

```php [PHP]
$vatly = new \Vatly\API\VatlyApiClient();
$vatly->setApiKey('live_your_api_key_here');

$subscriptions = $vatly->customers->subscriptions('customer_Lp3mNvBxKw7RjTgYcZaE')->page();
```

```json [Response]
{
  "data": [
    {
      "id": "subscription_Lp3mNvBxKw7RjTgYcZaE",
      "resource": "subscription",
      "customerId": "customer_Lp3mNvBxKw7RjTgYcZaE",
      "subscriptionPlanId": "subscription_plan_Rk5pQrSvWm8NjLhYbUcP",
      "testmode": false,
      "name": "Pro Monthly",
      "description": "Full access to all Pro features",
      "billingAddress": {
        "fullName": "John Doe",
        "companyName": "Acme Corp",
        "taxId": null,
        "streetAndNumber": "123 Main Street",
        "streetAdditional": null,
        "city": "Berlin",
        "region": null,
        "postalCode": "10115",
        "country": "DE"
      },
      "basePrice": {
        "value": "29.00",
        "currency": "EUR"
      },
      "quantity": 1,
      "interval": "month",
      "intervalCount": 1,
      "status": "active",
      "cancellationReason": null,
      "mandate": {
        "method": "card",
        "maskedIdentifier": "4242"
      },
      "startedAt": "2024-01-15T10:30:00Z",
      "endedAt": null,
      "canceledAt": null,
      "renewedAt": "2024-02-15T10:30:00Z",
      "renewedUntil": "2024-03-15T10:30:00Z",
      "nextRenewalAt": "2024-03-15T10:30:00Z",
      "trialUntil": null,
      "scheduledUpdate": null,
      "links": {
        "self": {
          "href": "https://api.vatly.com/v1/subscriptions/subscription_Lp3mNvBxKw7RjTgYcZaE",
          "type": "application/json"
        },
        "customer": {
          "href": "https://api.vatly.com/v1/customers/customer_Lp3mNvBxKw7RjTgYcZaE",
          "type": "application/json"
        }
      }
    }
  ],
  "count": 1,
  "links": {
    "self": {
      "href": "https://api.vatly.com/v1/customers/customer_Lp3mNvBxKw7RjTgYcZaE/subscriptions",
      "type": "application/json"
    },
    "next": null,
    "prev": null
  }
}
```

</code-group>

---

## Get a customer subscription

`GET /v1/customers/:customerId/subscriptions/:subscriptionId`

This endpoint allows you to retrieve a specific subscription for a specific customer.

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
        subscriptionId
      </code>
    </td>
    
    <td>
      <code>
        string
      </code>
    </td>
    
    <td>
      The unique identifier of the subscription.
    </td>
  </tr>
</tbody>
</table>

<code-group sync="api">

```bash [cURL]
curl https://api.vatly.com/v1/customers/customer_Lp3mNvBxKw7RjTgYcZaE/subscriptions/subscription_Lp3mNvBxKw7RjTgYcZaE \
  -H "Authorization: Bearer live_your_api_key_here"
```

```php [PHP]
$vatly = new \Vatly\API\VatlyApiClient();
$vatly->setApiKey('live_your_api_key_here');

$subscription = $vatly->customers->subscriptions('customer_Lp3mNvBxKw7RjTgYcZaE')->get('subscription_Lp3mNvBxKw7RjTgYcZaE');
```

```json [Response]
{
  "id": "subscription_Lp3mNvBxKw7RjTgYcZaE",
  "resource": "subscription",
  "customerId": "customer_Lp3mNvBxKw7RjTgYcZaE",
  "subscriptionPlanId": "subscription_plan_Rk5pQrSvWm8NjLhYbUcP",
  "testmode": false,
  "name": "Pro Monthly",
  "description": "Full access to all Pro features",
  "billingAddress": {
    "fullName": "John Doe",
    "companyName": "Acme Corp",
    "taxId": null,
    "streetAndNumber": "123 Main Street",
    "streetAdditional": null,
    "city": "Berlin",
    "region": null,
    "postalCode": "10115",
    "country": "DE"
  },
  "basePrice": {
    "value": "29.00",
    "currency": "EUR"
  },
  "quantity": 1,
  "interval": "month",
  "intervalCount": 1,
  "status": "active",
  "cancellationReason": null,
  "mandate": {
    "method": "card",
    "maskedIdentifier": "4242"
  },
  "startedAt": "2024-01-15T10:30:00Z",
  "endedAt": null,
  "canceledAt": null,
  "renewedAt": "2024-02-15T10:30:00Z",
  "renewedUntil": "2024-03-15T10:30:00Z",
  "nextRenewalAt": "2024-03-15T10:30:00Z",
  "trialUntil": null,
  "scheduledUpdate": null,
  "links": {
    "self": {
      "href": "https://api.vatly.com/v1/subscriptions/subscription_Lp3mNvBxKw7RjTgYcZaE",
      "type": "application/json"
    },
    "customer": {
      "href": "https://api.vatly.com/v1/customers/customer_Lp3mNvBxKw7RjTgYcZaE",
      "type": "application/json"
    }
  }
}
```

</code-group>

---

## Update a subscription

`PATCH /v1/subscriptions/:id`

This endpoint allows you to update a subscription. You can change the plan, quantity, or recurring price, and control proration and timing.

### Optional attributes

At least one of `subscriptionPlanId`, `quantity`, or `price` must be provided.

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
        subscriptionPlanId
      </code>
    </td>
    
    <td>
      <code>
        string
      </code>
    </td>
    
    <td>
      The ID of the subscription plan to update to (starts with <code>
        subscription_plan_
      </code>
      
      ). Must match the testmode of the current subscription.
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
      The new total quantity for the subscription (e.g. number of seats). This sets the quantity to the given value; it is not added to the current quantity. Must be at least 1.
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        price
      </code>
    </td>
    
    <td>
      <code>
        object
      </code>
    </td>
    
    <td>
      Set a new recurring price while keeping the current plan. A Money object with <code>
        value
      </code>
      
       (decimal string) and <code>
        currency
      </code>
      
       (<code>
        EUR
      </code>
      
       or <code>
        USD
      </code>
      
      ); the currency must match the subscription's own currency. Sent alongside <code>
        subscriptionPlanId
      </code>
      
      , it overrides the new plan's default price.
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        prorate
      </code>
    </td>
    
    <td>
      <code>
        boolean
      </code>
    </td>
    
    <td>
      How an immediate change is priced. When <code>
        true
      </code>
      
      , the customer pays the new price for the time left on the cycle, minus a credit for the old price over that same time. A prorated downgrade applied immediately is not accepted while time is left on the cycle (see below). When <code>
        false
      </code>
      
      , the customer pays the full new price for the current cycle on top of what they already paid. <strong>
        <code>
          false
        </code>
        
         does not skip the charge:
      </strong>
      
       use <code>
        prorationCharge: false
      </code>
      
       for that. Ignored when <code>
        prorationCharge
      </code>
      
       is <code>
        false
      </code>
      
      . Default: <code>
        true
      </code>
      
      .
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        prorationCharge
      </code>
    </td>
    
    <td>
      <code>
        boolean
      </code>
    </td>
    
    <td>
      Whether an immediate change is charged at all. When <code>
        true
      </code>
      
      , it is charged as set by <code>
        prorate
      </code>
      
       and <code>
        invoiceImmediately
      </code>
      
      . When <code>
        false
      </code>
      
      , the change applies now and nothing is charged for it: an upgrade costs nothing until the next renewal and a downgrade gets no credit. The next renewal bills the new price, unless a change is already scheduled for that renewal: that change still applies. With <code>
        false
      </code>
      
      , sending <code>
        invoiceImmediately: true
      </code>
      
      , <code>
        anchor
      </code>
      
      , <code>
        resetAnchor
      </code>
      
      , <code>
        trialUntil
      </code>
      
       or a plan with a different interval returns <code>
        422
      </code>
      
      , because each would start or bill a new cycle now. Default: <code>
        true
      </code>
      
      .
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        applyImmediately
      </code>
    </td>
    
    <td>
      <code>
        boolean
      </code>
    </td>
    
    <td>
      Whether to apply changes immediately or at the end of the current billing period. When <code>
        true
      </code>
      
      , changes take effect immediately (with proration if enabled). When <code>
        false
      </code>
      
      , the change is scheduled for the end of the current period and surfaced on the subscription's <code>
        scheduledUpdate
      </code>
      
      . During a trial, <code>
        true
      </code>
      
       ends the trial and starts the first paid cycle, which is charged right away (see below). Default: <code>
        false
      </code>
      
      .
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        invoiceImmediately
      </code>
    </td>
    
    <td>
      <code>
        boolean
      </code>
    </td>
    
    <td>
      Whether to invoice and charge the proration now instead of on the next renewal. Only applies when <code>
        applyImmediately
      </code>
      
       and <code>
        prorate
      </code>
      
       are both true. The proration order is created and charged asynchronously, typically within 15 to 30 minutes (see below). When <code>
        false
      </code>
      
       (the default), the proration delta is parked on the current cycle and billed as a line on the next renewal invoice: the customer gets one invoice and one payment covering both. If the subscription is canceled before that renewal, the parked amount is waived, so a customer is never charged at the moment they cancel. <strong>
        Set this to <code>
          true
        </code>
        
         on yearly and other long-interval plans
      </strong>
      
      , where the deferred delta may not be billed for many months and is waived entirely if the customer cancels in between. An immediate update during a trial is always charged right away, whatever this is set to, because it starts the first paid cycle. This does not apply to a subscription that is <code>
        on_grace_period
      </code>
      
      . Default: <code>
        false
      </code>
      
      .
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        anchor
      </code>
    </td>
    
    <td>
      <code>
        date | null
      </code>
    </td>
    
    <td>
      Set the billing anchor to a specific calendar date (<code>
        YYYY-MM-DD
      </code>
      
      , interpreted in UTC); the billing cycle is recalculated around it. <code>
        null
      </code>
      
       is treated as omitted. Cannot be combined with <code>
        resetAnchor
      </code>
      
      .
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        resetAnchor
      </code>
    </td>
    
    <td>
      <code>
        boolean
      </code>
    </td>
    
    <td>
      Reset the billing anchor to "now": the moment the update is processed becomes the new cycle anchor and future renewals align to it. Cannot be combined with <code>
        anchor
      </code>
      
      . Default: <code>
        false
      </code>
      
      .
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        trialUntil
      </code>
    </td>
    
    <td>
      <code>
        string
      </code>
    </td>
    
    <td>
      Extend or set a trial period until this date (ISO 8601 format). Cannot be combined with <code>
        anchor
      </code>
      
      .
    </td>
  </tr>
</tbody>
</table>

**Scheduling and proration behavior:**

- With `applyImmediately: false` (the default), the change is scheduled for the next billing cycle and returned on the subscription's `scheduledUpdate`. Scheduled updates are applied at renewal (they are no longer silently discarded) and are cleared only if the subscription is canceled before that renewal.
- A consumer whose paid term is longer than a month moves to monthly billing when it ends, at a monthly price of no less than €5.00 per unit (500 minor units of the subscription's currency, such as $5.00): before tax for tax-exclusive prices, including tax for tax-inclusive ones. The minimum applies to the monthly price; a discount can still make a charge lower. Scheduling such a consumer onto a monthly plan with a `price` under €5.00 returns `422` on `price.value`. Without a `price`, a cheaper monthly plan is billed at €5.00 a month. A monthly price under €5.00 that stays scheduled when such a consumer moves onto a longer term with `applyImmediately: true` is raised to €5.00 when that term ends. Monthly plans and subscriptions that bill monthly from the start keep their own price.
- A subscription whose `status` is `on_grace_period` has no next billing period. Scheduling an update for it returns `422`; resume the subscription first, or set `applyImmediately: true` to apply the change to the remaining period.
- An immediate update on an `on_grace_period` subscription can change the plan, price, or quantity for the remaining period, but not when that period ends: `anchor`, `resetAnchor`, and switching to a plan with a different interval each return `422`, because each would move the already-communicated end date.
- When `invoiceImmediately` is `true`, the proration order is created and charged asynchronously, typically within 15 to 30 minutes of the update, so the update response does not include it. Vatly waits briefly so that other charges for the same customer made around the same time are combined into one order and one payment, instead of several separate orders and charges. Follow the `order.paid` webhook (or `order.payment_failed` if the payment fails): the order's line has `relatedResources.subscriptionId` set to the subscription. In test mode, a card payment settles right away and a SEPA Direct Debit payment after 10 to 15 minutes; use [Simulate an order payment](/api-reference/test-helpers#simulate-an-order-payment) to settle or decline a pending payment on that order.
- When `invoiceImmediately` is `false`, the proration delta is parked on the current cycle and billed on the next renewal invoice. If the subscription is canceled before that renewal, the parked charge is waived.
- On an immediate prorated update (`applyImmediately: true`, `prorate: true`) that keeps the billing anchor, the customer pays the new price for the time left on the cycle, minus a credit for the old price over that same time.
- A prorated downgrade, price decrease or seat reduction applied immediately is not accepted while time is left on the cycle. It would give a negative charge, and the difference is not refunded mid-cycle, so the request returns `422`.
- **Recommended:** schedule the change for the next renewal (`applyImmediately: false`). The customer keeps their current plan until the cycle ends, and the lower price takes effect at renewal with no extra charge.
- To switch now with no credit and no charge, set `prorationCharge: false`. This also works for a downgrade while time is left on the cycle. The next renewal bills the new price, unless a change is already scheduled for that renewal: that change still applies.
- `prorationCharge: false` changes what the customer has, never when they are billed. Sending `invoiceImmediately: true`, `anchor`, `resetAnchor`, `trialUntil` or a plan with a different interval with it returns `422`. To move to a plan with a different interval, schedule the change instead (`applyImmediately: false`).
- Only switch immediately without proration (`prorate: false`) if the customer must lose access to the higher plan right away. This charges the full price of the new plan for the current cycle, without crediting what was already paid. It is billed right away with `invoiceImmediately: true`, otherwise on the next renewal invoice. `prorate: false` does not skip the charge: to apply a change without charging for it, use `prorationCharge: false`.

**Updating during a trial:**

- An immediate update (`applyImmediately: true`) during a trial ends the trial. The first paid cycle starts that day and is charged right away at the full new price, whatever `prorate` and `invoiceImmediately` are set to. The next renewal is one billing interval later, not at the original end of the trial. For example, a €30 monthly plan with a trial from 1 to 15 October that is changed on 5 October is charged €30 on 5 October and renews on 5 November.
- With `anchor`, the first paid cycle runs to that date instead. It is charged right away, priced per `prorate`, and renews on the anchor. Changed on 5 October with `anchor` set to 20 October, the same plan is charged €15 for 5 to 20 October with `prorate: true`, or the full €30 with `prorate: false`, and renews on 20 October.
- A scheduled update (`applyImmediately: false`) keeps the trial. The change applies from the first paid cycle, when the trial ends.
- An immediate update with `prorationCharge: false` also keeps the trial. The change applies now, the trial end date stays, and the trial end bills the new plan.
- A subscription whose `status` is `on_grace_period` still ends on the date it was given. An immediate update ends its trial without starting a paid cycle, and is not charged right away unless `invoiceImmediately` is `true`.

<code-group sync="api">

```bash [cURL]
curl -X PATCH https://api.vatly.com/v1/subscriptions/subscription_Lp3mNvBxKw7RjTgYcZaE \
  -H "Authorization: Bearer live_your_api_key_here" \
  -H "Content-Type: application/json" \
  -d '{
    "subscriptionPlanId": "subscription_plan_Wt5mNvBxKw7YcZaEjLhR",
    "prorate": true,
    "applyImmediately": true
  }'
```

```bash [cURL (switch without a charge)]
curl -X PATCH https://api.vatly.com/v1/subscriptions/subscription_Lp3mNvBxKw7RjTgYcZaE \
  -H "Authorization: Bearer live_your_api_key_here" \
  -H "Content-Type: application/json" \
  -d '{
    "subscriptionPlanId": "subscription_plan_Wt5mNvBxKw7YcZaEjLhR",
    "applyImmediately": true,
    "prorationCharge": false
  }'
```

```bash [cURL (change price)]
curl -X PATCH https://api.vatly.com/v1/subscriptions/subscription_Lp3mNvBxKw7RjTgYcZaE \
  -H "Authorization: Bearer live_your_api_key_here" \
  -H "Content-Type: application/json" \
  -d '{
    "price": { "value": "29.00", "currency": "EUR" },
    "applyImmediately": true
  }'
```

```php [PHP]
$vatly = new \Vatly\API\VatlyApiClient();
$vatly->setApiKey('live_your_api_key_here');

$subscription = $vatly->subscriptions->update('subscription_Lp3mNvBxKw7RjTgYcZaE', [
    'subscriptionPlanId' => 'subscription_plan_Wt5mNvBxKw7YcZaEjLhR',
    'prorate' => true,
    'applyImmediately' => true,
]);
```

```json [Response]
{
  "id": "subscription_Lp3mNvBxKw7RjTgYcZaE",
  "resource": "subscription",
  "customerId": "customer_Lp3mNvBxKw7RjTgYcZaE",
  "subscriptionPlanId": "subscription_plan_Rk5pQrSvWm8NjLhYbUcP",
  "testmode": false,
  "name": "Pro Yearly",
  "description": "Full access to all Pro features, billed yearly",
  "billingAddress": {
    "fullName": "John Doe",
    "companyName": "Acme Corp",
    "taxId": null,
    "streetAndNumber": "123 Main Street",
    "streetAdditional": null,
    "city": "Berlin",
    "region": null,
    "postalCode": "10115",
    "country": "DE"
  },
  "basePrice": {
    "value": "290.00",
    "currency": "EUR"
  },
  "quantity": 1,
  "interval": "year",
  "intervalCount": 1,
  "status": "active",
  "cancellationReason": null,
  "mandate": {
    "method": "card",
    "maskedIdentifier": "4242"
  },
  "startedAt": "2024-01-15T10:30:00Z",
  "endedAt": null,
  "canceledAt": null,
  "renewedAt": "2024-02-15T10:30:00Z",
  "renewedUntil": "2025-02-15T10:30:00Z",
  "nextRenewalAt": "2025-02-15T10:30:00Z",
  "trialUntil": null,
  "scheduledUpdate": null,
  "links": {
    "self": {
      "href": "https://api.vatly.com/v1/subscriptions/subscription_Lp3mNvBxKw7RjTgYcZaE",
      "type": "application/json"
    },
    "customer": {
      "href": "https://api.vatly.com/v1/customers/customer_Lp3mNvBxKw7RjTgYcZaE",
      "type": "application/json"
    }
  }
}
```

</code-group>

---

## Create billing update link

`POST /v1/subscriptions/:id/billing-update-link`

Creates a signed link that the customer can use to update the billing details for this subscription (billing address, VAT number, and company name) via a hosted flow.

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
        redirectUrlSuccess
      </code>
    </td>
    
    <td>
      <code>
        string
      </code>
    </td>
    
    <td>
      URL to redirect after successful billing update.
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
      URL to redirect if customer cancels the update.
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
        billingAddress
      </code>
    </td>
    
    <td>
      <code>
        object
      </code>
    </td>
    
    <td>
      Optional editable prefill for the hosted billing update form. When supplied, it <strong>
        replaces
      </strong>
      
       the subscription's stored billing details as the prefill, so send every field you want shown; empty strings give a blank form. Omit it, or send <code>
        null
      </code>
      
       or <code>
        {}
      </code>
      
      , to prefill the stored details. <code>
        country
      </code>
      
       must be an ISO 3166-1 alpha-2 code. A supplied <code>
        taxId
      </code>
      
       is only a prefill; it is not registered until the customer submits the form.
    </td>
  </tr>
</tbody>
</table>

<code-group sync="api">

```bash [cURL]
curl -X POST https://api.vatly.com/v1/subscriptions/subscription_Lp3mNvBxKw7RjTgYcZaE/billing-update-link \
  -H "Authorization: Bearer live_your_api_key_here" \
  -H "Content-Type: application/json" \
  -d '{
    "redirectUrlSuccess": "https://example.com/billing-updated",
    "redirectUrlCanceled": "https://example.com/account/billing",
    "billingAddress": {
      "companyName": "Acme Corp",
      "taxId": "DE123456789"
    }
  }'
```

```php [PHP]
$vatly = new \Vatly\API\VatlyApiClient();
$vatly->setApiKey('live_your_api_key_here');

$response = $vatly->subscriptions->createBillingUpdateLink('subscription_Lp3mNvBxKw7RjTgYcZaE', [
    'redirectUrlSuccess' => 'https://example.com/billing-updated',
    'redirectUrlCanceled' => 'https://example.com/account/billing',
    'billingAddress' => [
        'companyName' => 'Acme Corp',
        'taxId' => 'DE123456789',
    ],
]);

// Redirect the customer to the hosted billing update page
header('Location: ' . $response->href, true, 303);
```

```json [Response]
{
  "href": "https://vatly.com/subscriptions/subscription_Lp3mNvBxKw7RjTgYcZaE/billing?token=xyz...",
  "type": "text/html"
}
```

</code-group>

---

## Cancel a subscription

`DELETE /v1/subscriptions/:id`

This endpoint allows you to cancel a subscription. By default, the subscription will remain active until the end of the current billing period (grace period), after which it will be fully canceled. Set `immediately=true` to cancel immediately.

During the grace period the subscription's `status` is `on_grace_period` and `canceledAt` is set, while `endedAt` stays `null`. A grace-period cancellation can still be reversed with [Resume a subscription](#resume-a-subscription) until the period lapses. A subscription canceled with `immediately=true` (status `canceled`) cannot be reactivated; create a new subscription instead.

Canceling a subscription that has already ended, or canceling with a grace period while it is already on its grace period, changes nothing: the response is still `204` and no webhook is sent. Canceling immediately while it is on its grace period ends it now.

### Optional query parameters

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
        immediately
      </code>
    </td>
    
    <td>
      <code>
        boolean
      </code>
    </td>
    
    <td>
      Cancel immediately instead of at period end. Default: <code>
        false
      </code>
      
      .
    </td>
  </tr>
</tbody>
</table>

<code-group>

```bash [cURL]
curl -X DELETE https://api.vatly.com/v1/subscriptions/subscription_Lp3mNvBxKw7RjTgYcZaE \
  -H "Authorization: Bearer live_your_api_key_here"
```

```bash [cURL (immediate)]
curl -X DELETE "https://api.vatly.com/v1/subscriptions/subscription_Lp3mNvBxKw7RjTgYcZaE?immediately=true" \
  -H "Authorization: Bearer live_your_api_key_here"
```

```php [PHP]
$vatly = new \Vatly\API\VatlyApiClient();
$vatly->setApiKey('live_your_api_key_here');

$vatly->subscriptions->cancel('subscription_Lp3mNvBxKw7RjTgYcZaE');
```

</code-group>

Returns `204 No Content` on success.

---

## Resume a subscription

`POST /v1/subscriptions/:id/resume`

Resumes a subscription that was canceled **with a grace period**, while it is still within that period.

**When this works:**

- The subscription's `status` is `on_grace_period`.
- `endedAt` stays `null` throughout the grace period; resumability is keyed off `status`, not `endedAt`.

**Result:**

- Status returns to `active`.
- The existing billing cycle and renewal schedule are preserved (no new charge fires immediately) and the original payment mandate remains in effect.
- `canceledAt` is cleared and a `subscription.resumed` webhook is delivered.
- The refreshed subscription is returned in the response body.

**When this does not work** (returns `422`):

- The subscription was canceled immediately (`status` is `canceled`).
- The grace period has already lapsed (`status` is now `canceled` and `endedAt` is set).
- The subscription is already active (the no-op is rejected for clarity, not silently ignored).

In all of those cases, create a new subscription instead.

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
        id
      </code>
    </td>
    
    <td>
      <code>
        string
      </code>
    </td>
    
    <td>
      The unique identifier of the subscription.
    </td>
  </tr>
</tbody>
</table>

<code-group sync="api">

```bash [cURL]
curl -X POST https://api.vatly.com/v1/subscriptions/subscription_Lp3mNvBxKw7RjTgYcZaE/resume \
  -H "Authorization: Bearer live_your_api_key_here"
```

```php [PHP]
$vatly = new \Vatly\API\VatlyApiClient();
$vatly->setApiKey('live_your_api_key_here');

$subscription = $vatly->subscriptions->resume('subscription_Lp3mNvBxKw7RjTgYcZaE');
```

```json [Response]
{
  "id": "subscription_Lp3mNvBxKw7RjTgYcZaE",
  "resource": "subscription",
  "customerId": "customer_Lp3mNvBxKw7RjTgYcZaE",
  "subscriptionPlanId": "subscription_plan_Rk5pQrSvWm8NjLhYbUcP",
  "testmode": false,
  "name": "Pro Monthly",
  "description": "Full access to all Pro features",
  "billingAddress": {
    "fullName": "John Doe",
    "companyName": "Acme Corp",
    "taxId": null,
    "streetAndNumber": "123 Main Street",
    "streetAdditional": null,
    "city": "Berlin",
    "region": null,
    "postalCode": "10115",
    "country": "DE"
  },
  "status": "active",
  "cancellationReason": null,
  "mandate": {
    "method": "card",
    "maskedIdentifier": "4242"
  },
  "basePrice": {
    "value": "29.00",
    "currency": "EUR"
  },
  "quantity": 1,
  "interval": "month",
  "intervalCount": 1,
  "startedAt": "2024-01-15T10:30:00Z",
  "endedAt": null,
  "canceledAt": null,
  "renewedAt": "2024-02-15T10:30:00Z",
  "renewedUntil": "2024-03-15T10:30:00Z",
  "nextRenewalAt": "2024-03-15T10:30:00Z",
  "trialUntil": null,
  "scheduledUpdate": null,
  "links": {
    "self": {
      "href": "https://api.vatly.com/v1/subscriptions/subscription_Lp3mNvBxKw7RjTgYcZaE",
      "type": "application/json"
    },
    "customer": {
      "href": "https://api.vatly.com/v1/customers/customer_Lp3mNvBxKw7RjTgYcZaE",
      "type": "application/json"
    }
  }
}
```

</code-group>
