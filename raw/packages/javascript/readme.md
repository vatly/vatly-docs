# JavaScript SDK

> Official TypeScript SDK for Vatly, the European Merchant of Record for AI, software and digital products.

![Vatly SDK for JavaScript & TypeScript](https://raw.githubusercontent.com/vatly/vatly-api-js/main/art/banner.png)

> **Alpha — under active development. Every alpha release may include breaking changes. Lock the version you install and review the release notes before upgrading.**

Official TypeScript SDK for Vatly, the European Merchant of Record for AI, software and digital products. Create checkouts and manage customers, subscriptions, and orders from your server.

For all endpoint fields and options, see the [API reference](https://docs.vatly.com/api-reference). The [OpenAPI spec](https://docs.vatly.com/openapi.yaml) is also available for tooling.

## Installation

Install the latest alpha; `--save-exact` pins the installed version in `package.json`:

```bash
npm install --save-exact @getvatly/sdk
# or: pnpm add --save-exact @getvatly/sdk
```

The package ships ESM + CommonJS builds and its own TypeScript types. It uses the
platform `fetch` and Web Crypto — no `axios`, `node-fetch`, or `node:crypto` — so
it can run on Node and modern edge hosts. Keep API keys on the server.

## Quick start

Initialize the client with your API key and create a checkout.

### API Keys

Get your API keys from the [Vatly Dashboard](https://my.vatly.com) under **Settings > API**.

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
        live_
      </code>
    </td>
    
    <td>
      <code>
        prefix
      </code>
    </td>
    
    <td>
      Production transactions, real charges.
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        test_
      </code>
    </td>
    
    <td>
      <code>
        prefix
      </code>
    </td>
    
    <td>
      Sandbox testing, no real charges.
    </td>
  </tr>
</tbody>
</table>

The client validates the key format at construction and exposes the detected
mode on `client.mode` (`"live"` or `"test"`).

```ts
import { VatlyClient } from "@getvatly/sdk";

const vatly = new VatlyClient({
  apiKey: process.env.VATLY_API_KEY, // live_… or test_…
});

// Create a checkout
const checkout = await vatly.checkouts.create({
  redirectUrlSuccess: "https://yourapp.com/success",
  redirectUrlCanceled: "https://yourapp.com/canceled",
  products: [{ id: "subscription_plan_abc123", quantity: 1 }],
});

// Redirect the customer to the hosted checkout page
console.log(checkout.links.checkoutUrl.href);
```

On Node, `VATLY_API_KEY` is read from `process.env` as a fallback. On edge
runtimes without `process`, pass `apiKey` explicitly.

## Idempotency

The SDK automatically attaches an `Idempotency-Key` header to every `POST`,
`PATCH`, and `DELETE` request (a UUID v4). Checkout creation, subscription
updates, and refund cancellations are protected out of the box, and the key is
reused across automatic retries so a retried call is deduped server-side.

Separate method calls generate separate keys. Reuse an explicit key when your
application retries the same operation after an uncertain result.

### Override the key per call

Pass `idempotencyKey` in the request options when you have your own request ID:

```ts
await vatly.checkouts.create(body, { idempotencyKey: "checkout-create-123" });

await vatly.subscriptions.update("subscription_123", { quantity: 2 }, {
  idempotencyKey: "subscription-update-123",
});
```

### Custom generator or disable auto-generation

```ts
// Custom generator (e.g. tie keys to a tracing span)
new VatlyClient({ idempotencyKeyGenerator: () => span.context().traceId });

// Disable entirely — caller must supply opts.idempotencyKey for retries to work
new VatlyClient({ idempotencyKeyGenerator: false });
```

## Retries

GETs and keyed mutations retry `429`, `5xx`, timeouts, and network failures
with exponential backoff and jitter (default `maxRetries: 2`), honoring
`Retry-After`. Keyed `409` errors retry only when
`details.idempotency_outcome` is `in_progress`. An `unknown` outcome requires
reading/reconciling the resource before any further mutation.

## Pagination

List endpoints are cursor-paginated. Use `list()` for a single page or
`listAll()` to walk every page with `for await`:

```ts
const page = await vatly.orders.list({ limit: 25 });

for await (const order of vatly.orders.listAll({ limit: 100 })) {
  // ...
}
```

## Resources

The SDK provides access to all Vatly API resources. The complete method and
return-type inventory is in the [operation reference](/packages/javascript/api).

<table>
<thead>
  <tr>
    <th>
      Resource
    </th>
    
    <th>
      Description
    </th>
  </tr>
</thead>

<tbody>
  <tr>
    <td>
      <a href="/packages/javascript/checkouts">
        Checkouts
      </a>
    </td>
    
    <td>
      Create hosted payment pages
    </td>
  </tr>
  
  <tr>
    <td>
      <a href="/packages/javascript/customers">
        Customers
      </a>
    </td>
    
    <td>
      Manage customer records
    </td>
  </tr>
  
  <tr>
    <td>
      <a href="/packages/javascript/subscriptions">
        Subscriptions
      </a>
    </td>
    
    <td>
      Recurring billing
    </td>
  </tr>
  
  <tr>
    <td>
      <a href="/packages/javascript/subscriptionplans">
        Subscription Plans
      </a>
    </td>
    
    <td>
      Define subscription products
    </td>
  </tr>
  
  <tr>
    <td>
      <a href="/packages/javascript/oneoffproducts">
        One-Off Products
      </a>
    </td>
    
    <td>
      Single-purchase products
    </td>
  </tr>
  
  <tr>
    <td>
      <a href="/packages/javascript/orders">
        Orders
      </a>
    </td>
    
    <td>
      Transaction records
    </td>
  </tr>
  
  <tr>
    <td>
      <a href="/packages/javascript/refunds">
        Refunds
      </a>
    </td>
    
    <td>
      Process refunds
    </td>
  </tr>
  
  <tr>
    <td>
      <a href="/packages/javascript/chargebacks">
        Chargebacks
      </a>
    </td>
    
    <td>
      Handle disputes
    </td>
  </tr>
  
  <tr>
    <td>
      <a href="/packages/javascript/webhooks">
        Webhooks
      </a>
    </td>
    
    <td>
      Endpoint management and real-time event notifications
    </td>
  </tr>
</tbody>
</table>

## Error handling

Every error the SDK raises extends `VatlySdkError`. Every non-2xx response and
network failure is a `VatlyError` (with `.status`, `0` for network failures);
the other classes cover configuration, invalid arguments and webhooks.

<table>
<thead>
  <tr>
    <th>
      Name
    </th>
    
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
        VatlyAuthError
      </code>
    </td>
    
    <td>
      <code>
        401
      </code>
    </td>
    
    <td>
      Missing or invalid API key.
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        VatlyForbiddenError
      </code>
    </td>
    
    <td>
      <code>
        403
      </code>
    </td>
    
    <td>
      Authenticated but not allowed.
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        VatlyNotFoundError
      </code>
    </td>
    
    <td>
      <code>
        404
      </code>
    </td>
    
    <td>
      Resource does not exist.
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        VatlyConflictError
      </code>
    </td>
    
    <td>
      <code>
        409
      </code>
    </td>
    
    <td>
      Conflict; inspect <code>
        .details
      </code>
      
       and <code>
        .retryAfter
      </code>
      
      .
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        VatlyValidationError
      </code>
    </td>
    
    <td>
      <code>
        422
      </code>
    </td>
    
    <td>
      Invalid request; exposes <code>
        .errors: Record<string, string[]>
      </code>
      
      .
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        VatlyRateLimitError
      </code>
    </td>
    
    <td>
      <code>
        429
      </code>
    </td>
    
    <td>
      Rate limited; exposes <code>
        .retryAfter
      </code>
      
       (seconds).
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        VatlyServiceUnavailableError
      </code>
    </td>
    
    <td>
      <code>
        503
      </code>
    </td>
    
    <td>
      Temporarily unavailable, before processing; exposes <code>
        .retryAfter
      </code>
      
       (seconds). Extends <code>
        VatlyApiError
      </code>
      
      .
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        VatlyApiError
      </code>
    </td>
    
    <td>
      other
    </td>
    
    <td>
      Any other API error.
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        VatlyConnectionError
      </code>
      
       / <code>
        VatlyTimeoutError
      </code>
    </td>
    
    <td>
      —
    </td>
    
    <td>
      Network failure / timeout.
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        VatlyConfigurationError
      </code>
    </td>
    
    <td>
      —
    </td>
    
    <td>
      Missing or malformed API key, a non-https <code>
        baseUrl
      </code>
      
      , invalid client options, a test helper called with a live key, or a runtime without <code>
        fetch
      </code>
      
       or Web Crypto. Not a <code>
        VatlyError
      </code>
      
      .
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        VatlyInvalidArgumentError
      </code>
    </td>
    
    <td>
      —
    </td>
    
    <td>
      An invalid value passed to an SDK function, such as a malformed Money value. Not a <code>
        VatlyError
      </code>
      
      .
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        VatlyInvalidSignatureError
      </code>
    </td>
    
    <td>
      —
    </td>
    
    <td>
      A webhook signature failed verification. Its subclass <code>
        VatlyWebhookSecretNotConfiguredError
      </code>
      
       means no secret is set. Not a <code>
        VatlyError
      </code>
      
      .
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        VatlyInvalidWebhookPayloadError
      </code>
    </td>
    
    <td>
      —
    </td>
    
    <td>
      A signed webhook body is not a valid delivery. Not a <code>
        VatlyError
      </code>
      
      .
    </td>
  </tr>
</tbody>
</table>

Errors include the request method and URL, and `.code` when the body has one,
such as `service_unavailable`. More codes may be added. Resource and list methods also raise
`VatlyApiError` for malformed JSON, empty bodies, unexpected 204 responses, or
JSON `null`. Documented no-content operations accept empty success responses;
other resource fields are not runtime schema-validated.

```ts
import { VatlyValidationError } from "@getvatly/sdk";

try {
  await vatly.customers.create({ email: "" });
} catch (err) {
  if (err instanceof VatlyValidationError) {
    console.error(err.errors.email);
  } else {
    throw err;
  }
}
```

## Money

Monetary amounts are `Money` objects — `{ value, currency }` where `value` is a
**decimal string** to preserve precision. Never coerce `value` to a JavaScript
`number`. Helpers convert to/from integer minor units:

```ts
import { toMinorUnits, fromMinorUnits } from "@getvatly/sdk";

toMinorUnits({ value: "29.00", currency: "EUR" }); // → 2900n
fromMinorUnits(2900n, "EUR");                       // → { value: "29.00", currency: "EUR" }
toMinorUnits({ value: "-39.00", currency: "EUR" }); // → -3900n (credit orders)
```

Both use the currency's own minor unit: 2 for EUR and USD, 0 for JPY. Negative
values only appear in responses, such as credit orders; request amounts are
never negative.

## Requirements

- Node 20+, Cloudflare Workers, Vercel Edge, Deno, or Bun
- Platform `fetch` and Web Crypto (built in on all supported runtimes)

## Backward compatibility

From v1.0.0, `@getvatly/sdk` follows [semantic versioning](https://semver.org):
a minor or patch release does not break code that uses its public API. The
public API is what `@getvatly/sdk` and `@getvatly/sdk/webhooks` export and
this documentation describes. These are not covered:

- The generated OpenAPI types `components`, `paths` and `operations`, which
change whenever the API changes. Use the named types (`Order`,
`Subscription`, `CreateCheckoutRequest`, ...) instead.
- The low-level helpers `paginate`, `extractStartingAfter`,
`buildClientInfoHeader`, `detectRuntime`, `parseSignatureHeader` and
`computeSignatureV1`. They stay exported for tests and tooling, but may
change in a minor release.
- Subclassing the SDK's classes.
- Dropping a Node.js version that has reached end of life upstream. Node 20 or
later is required today.

**The API grows, so these are minor changes, not breaking ones:** a new
endpoint or resource method, a new optional request field, a new response
field, a new value in a response enum (a status, `cancellationReason`,
`currency`, an error `code`), and a new webhook event, which joins
`WebhookEventName` and the `KnownWebhookEvent` union. Keep a `default` branch
when you switch on an enum or an event name, and handle `event.known === false`
for events your SDK version doesn't type yet.

A new API version (`/v2`) comes with a new major version of the SDK.
