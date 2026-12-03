# Errors

> This guide covers API error handling, including status codes and error types.

You can tell if your request was successful by checking the status code in the API response. If a response is unsuccessful, use the HTTP status code and error message to understand what went wrong.

---

## Status codes

Here is a list of the different categories of status codes returned by the Vatly API. Use these to understand if a request was successful.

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
        2xx
      </code>
    </td>
    
    <td>
      A 2xx status code indicates a successful response.
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        4xx
      </code>
    </td>
    
    <td>
      A 4xx status code indicates a client error. This means there's an issue with the request.
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        5xx
      </code>
    </td>
    
    <td>
      A 5xx status code indicates a server error. This means the issue is on Vatly's end and we are automatically notified of the problem.
    </td>
  </tr>
</tbody>
</table>

### Common status codes

<table>
<thead>
  <tr>
    <th>
      Code
    </th>
    
    <th>
      Meaning
    </th>
  </tr>
</thead>

<tbody>
  <tr>
    <td>
      <code>
        200
      </code>
    </td>
    
    <td>
      OK - Request succeeded.
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        201
      </code>
    </td>
    
    <td>
      Created - Resource was successfully created.
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        204
      </code>
    </td>
    
    <td>
      No Content - Request succeeded with no response body (e.g., deletes).
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        400
      </code>
    </td>
    
    <td>
      Bad Request - The request was malformed.
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        401
      </code>
    </td>
    
    <td>
      Unauthorized - Invalid or missing API key.
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        403
      </code>
    </td>
    
    <td>
      Forbidden - The API key doesn't have permission for this action, or the account is suspended (<code>
        account_suspended
      </code>
      
      ).
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        404
      </code>
    </td>
    
    <td>
      Not Found - The requested resource doesn't exist.
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        409
      </code>
    </td>
    
    <td>
      Conflict - Idempotency mismatch, request still in progress, outcome unknown, a concurrent write, or a refund of the same order already being created.
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        422
      </code>
    </td>
    
    <td>
      Unprocessable Entity - Validation failed. Check the <code>
        errors
      </code>
      
       field for details.
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        429
      </code>
    </td>
    
    <td>
      Too Many Requests - Rate limit exceeded. Slow down your requests.
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        500
      </code>
    </td>
    
    <td>
      Internal Server Error - Something went wrong on Vatly's end.
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        503
      </code>
    </td>
    
    <td>
      Service Unavailable - Temporarily unavailable: creating checkouts is paused, or Vatly couldn't handle the request just now (<code>
        service_unavailable
      </code>
      
      ). Retry after <code>
        Retry-After
      </code>
      
       seconds.
    </td>
  </tr>
</tbody>
</table>

---

## Error responses

Whenever a request is unsuccessful, the Vatly API will return an error response with a human-readable message. Combine it with the HTTP status code to understand what has gone wrong and how to fix it. Most of the error messages are pretty helpful and actionable.

```json [Error response]
{
  "message": "Resource not found."
}
```

Some errors also include an optional `details` object with structured context about the failure. Treat unknown keys as forward-compatible additions and branch on the HTTP status code rather than the shape of `details`.

```json [Error response with details]
{
  "message": "The requested resource was not found.",
  "details": {
    "resource_type": "checkout",
    "resource_id": "checkout_abc123"
  }
}
```

### Suspended accounts

When Vatly has suspended your account, every request with your live and test API keys returns `403` with the code `account_suspended`. Retrying won't help: contact the support address in the message. You can still sign in to the dashboard to view your data.

```json [Suspended account]
{
  "message": "This merchant account has been suspended. Contact hello@vatly.com for help.",
  "code": "account_suspended"
}
```

### Temporarily unavailable

If Vatly can't handle the request at that moment, it returns `503` with the code `service_unavailable` and a `Retry-After` header. This is answered before your request is processed: nothing was done and nothing was stored under its `Idempotency-Key`, so retry the same request with the same key after the interval. It never means your account was suspended. A failure after your request was processed, for example while sending its webhooks, is an ordinary `500`: the change may already have taken effect, so check the resource before retrying with a new key.

```json [Account status unavailable]
{
  "message": "This request could not be completed right now. Retry in a moment.",
  "code": "service_unavailable"
}
```

### Validation errors

When a `422` status code is returned, the response includes field-specific error details:

```json [Validation error response]
{
  "message": "The given data was invalid.",
  "errors": {
    "email": [
      "The email field is required."
    ],
    "products.0.id": [
      "The selected products.0.id is invalid."
    ]
  }
}
```

The `errors` object uses dot notation for nested fields. Each key maps to an array of error messages for that field.

A request field that the API reference lists as nullable accepts `null`, which is treated the same as leaving the field out.

Send only the fields the API reference documents. Vatly still accepts a field it does not define, but this will change: such requests are planned to return `422`.
