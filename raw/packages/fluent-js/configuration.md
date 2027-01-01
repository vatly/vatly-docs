# Installation and configuration

> Fluent requires @getvatly/sdk as a peer.

Fluent requires `@getvatly/sdk` as a peer. Install the latest alpha of both; `--save-exact` pins the installed versions:

```sh
npm install --save-exact @getvatly/sdk @getvatly/fluent
```

Use Node 20+ or a runtime with Fetch and Web Crypto. ESM, CommonJS, and TypeScript
declarations are included. Keep keys and secrets on the server, never in browser
code or `NEXT_PUBLIC_*` variables.

## Create the billing service

Pass your server's `VATLY_API_KEY` to this factory:

```ts
import { VatlyClient } from '@getvatly/sdk';
import { Vatly, type Wiring } from '@getvatly/fluent';

export function createBilling(
  apiKey: string,
  drivers: Omit<Wiring, 'api' | 'redirectUrlSuccess' | 'redirectUrlCanceled'> = {},
) {
  return new Vatly({
    ...drivers,
    api: new VatlyClient({ apiKey, timeoutMs: 15_000, maxRetries: 2 }),
    redirectUrlSuccess: 'https://app.example.com/billing/return',
    redirectUrlCanceled: 'https://app.example.com/billing/canceled',
  });
}
```

`test_` keys select test mode; `live_` keys charge real money. Both use the same
API URL. All IDs and bindings must match the key's storefront and mode.

Checkout creation needs only `api` and redirect URLs. Add [storage drivers](/packages/fluent-js/coreconcepts)
for bindings, local subscription updates, and webhook persistence. Missing drivers
fail when used. For webhooks, also set `webhookSecret` from `VATLY_WEBHOOK_SECRET`,
the endpoint's signing secret—not the API key.

Use `vatly.api` for SDK operations without a Fluent helper, including catalogue
management, pagination, and webhook endpoints.

## Handle errors and retries

```ts
import { VatlyValidationError } from '@getvatly/sdk';
import { FluentError, type Vatly } from '@getvatly/fluent';

export async function renameCustomer(vatly: Vatly, customerId: string, name: string) {
  try {
    return await vatly.customer(customerId).update({ name });
  } catch (error) {
    if (error instanceof VatlyValidationError) {
      return { validationErrors: error.errors };
    }
    if (error instanceof FluentError) throw error; // Fix local input or wiring.
    throw error; // Preserve SDK status, details, and cause for your error handler.
  }
}
```

SDK errors pass through unchanged. Fluent throws its own errors before sending
anything; all but `WebhookModeMismatchError` are subclasses of `FluentError`:

<table>
<thead>
  <tr>
    <th>
      Error
    </th>
    
    <th>
      Thrown when
    </th>
    
    <th>
      Fields
    </th>
  </tr>
</thead>

<tbody>
  <tr>
    <td>
      <code>
        IncompleteWiringError
      </code>
    </td>
    
    <td>
      A feature needs a <code>
        Wiring
      </code>
      
       dependency you did not pass.
    </td>
    
    <td>
      <code>
        dependency
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        IncompleteInformationError
      </code>
    </td>
    
    <td>
      A request misses redirect URLs, items or an email, or <code>
        state()
      </code>
      
       is called on a handle without a record.
    </td>
    
    <td>
      <code>
        fields
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        InvalidInputError
      </code>
    </td>
    
    <td>
      Metadata, quantity, trial or mode would be refused by the API.
    </td>
    
    <td>
      
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        CustomerAlreadyBoundError
      </code>
    </td>
    
    <td>
      A customer binding would be overwritten.
    </td>
    
    <td>
      <code>
        hostCustomerId
      </code>
      
      , <code>
        attemptedVatlyCustomerId
      </code>
      
      , <code>
        existingVatlyCustomerId
      </code>
      
      , <code>
        existingHostCustomerId
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        WebhookModeMismatchError
      </code>
    </td>
    
    <td>
      A signed webhook is for the other mode than the API key. It extends the SDK's <code>
        VatlyInvalidSignatureError
      </code>
      
      .
    </td>
    
    <td>
      <code>
        webhookTestmode
      </code>
    </td>
  </tr>
</tbody>
</table>

Reuse an `idempotencyKey` when retrying the same mutation: a timeout does not mean
it failed. See [checkout retries](/packages/fluent-js/checkouts#payloads-and-retries).

For HTTP options and field details, see the [API reference](https://docs.vatly.com/api-reference)
and [errors guide](https://docs.vatly.com/guides/errors).
