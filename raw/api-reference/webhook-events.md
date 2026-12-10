# Webhook Events

> Inspect individual webhook events and retrieve the full payload that was delivered by Vatly.

## The webhook event model

Webhook events let you inspect the exact payload Vatly generated for a domain event. This is the **persisted** event, the record returned by this endpoint. The `webhook.setup` verification call is a delivery-only handshake and is never persisted, so it does not appear here. For the full list of events and the live delivery envelope, see the [Webhooks guide](/guides/webhooks).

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
      Unique identifier for the webhook event (starts with <code>
        webhook_event_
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
        webhook_event
      </code>
      
      .
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        eventName
      </code>
    </td>
    
    <td>
      <code>
        string
      </code>
    </td>
    
    <td>
      The event name, such as <code>
        order.paid
      </code>
      
      , <code>
        refund.completed
      </code>
      
      , or <code>
        subscription_plan.update_approved
      </code>
      
      . See the <a href="/guides/webhooks#event-types">
        Webhooks guide
      </a>
      
       for the full list.
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        reason
      </code>
    </td>
    
    <td>
      <code>
        string | null
      </code>
    </td>
    
    <td>
      Why the event fired, for events with more than one cause. Always present; <code>
        null
      </code>
      
       for every event except <code>
        subscription.updated
      </code>
      
      , where it is <code>
        updated_immediately
      </code>
      
      , <code>
        updated_on_renewal
      </code>
      
      , or <code>
        renewed
      </code>
      
      . New values may be added over time.
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        entityType
      </code>
    </td>
    
    <td>
      <code>
        string
      </code>
    </td>
    
    <td>
      The resource type the event refers to, such as <code>
        order
      </code>
      
      , <code>
        refund
      </code>
      
      , <code>
        subscription
      </code>
      
      , <code>
        checkout
      </code>
      
      , <code>
        customer
      </code>
      
      , <code>
        one_off_product
      </code>
      
      , or <code>
        subscription_plan
      </code>
      
      .
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        entityId
      </code>
    </td>
    
    <td>
      <code>
        string
      </code>
    </td>
    
    <td>
      The ID of the related resource.
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        object
      </code>
    </td>
    
    <td>
      <code>
        object
      </code>
    </td>
    
    <td>
      The full resource payload as it existed when the event occurred (an Order, Chargeback, Refund, Subscription, Checkout, Customer, OneOffProduct, or SubscriptionPlan), keyed by its own <code>
        resource
      </code>
      
       field. Note <code>
        object.resource
      </code>
      
       can differ from <code>
        entityType
      </code>
      
      : chargeback events carry <code>
        entityType: order
      </code>
      
       but a Chargeback <code>
        object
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
      When the event occurred (ISO 8601 format).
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
      Whether the event originated from a test-mode resource.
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
      HATEOAS links. Contains <code>
        self
      </code>
      
      .
    </td>
  </tr>
</tbody>
</table>

---

## Get a webhook event

`GET /v1/webhook-events/:eventId`

This endpoint returns the full webhook event payload for a specific event ID.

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
        eventId
      </code>
    </td>
    
    <td>
      <code>
        string
      </code>
    </td>
    
    <td>
      The unique identifier of the webhook event.
    </td>
  </tr>
</tbody>
</table>

<code-group sync="api">

```bash [cURL]
curl https://api.vatly.com/v1/webhook-events/webhook_event_Qk8pRtSvWm2NjLhYcZaE \
  -H "Authorization: Bearer live_your_api_key_here"
```

```php [PHP]
$vatly = new \Vatly\API\VatlyApiClient();
$vatly->setApiKey('live_your_api_key_here');

$event = $vatly->webhookEvents->get('webhook_event_Qk8pRtSvWm2NjLhYcZaE');
```

```json [Response]
{
  "id": "webhook_event_Qk8pRtSvWm2NjLhYcZaE",
  "resource": "webhook_event",
  "eventName": "order.paid",
  "reason": null,
  "entityType": "order",
  "entityId": "order_Hn5xWqVfKm8RjTgYbUcP",
  "createdAt": "2024-01-15T10:30:00Z",
  "testmode": false,
  "object": {
    "id": "order_Hn5xWqVfKm8RjTgYbUcP",
    "resource": "order",
    "testmode": false,
    "status": "paid",
    "total": {
      "value": "29.99",
      "currency": "EUR"
    },
    "subtotal": {
      "value": "24.79",
      "currency": "EUR"
    }
  },
  "links": {
    "self": {
      "href": "https://api.vatly.com/v1/webhook-events/webhook_event_Qk8pRtSvWm2NjLhYcZaE",
      "type": "application/json"
    }
  }
}
```

</code-group>
