# Rust Fluent

> Create checkouts, change subscriptions and keep your own billing records in step with Vatly, in any Rust framework.

Create checkouts, change subscriptions and keep your own billing records in step with Vatly, in any Rust framework. Vatly is the European Merchant of Record for AI, software and digital products.

**Alpha — under active development. Every alpha release may include breaking changes. Lock the version you install and review the release notes before upgrading.**

The Rust counterpart of [PHP Fluent](https://docs.vatly.com/packages/fluent-php/readme). It builds on the [Rust SDK](https://docs.vatly.com/packages/rust/readme) and keeps your framework and database: create hosted checkouts, change subscriptions, bind Vatly customers to your users, and sync orders and subscriptions through verified webhooks. Use it with Axum, Actix or another framework; you supply the routes and the storage. In a Laravel for Rust app, use [Laravel for Rust](https://docs.vatly.com/packages/laravel-rust/readme), which wires this for you.

## Install

```sh
cargo add vatly-fluent
```

`cargo add` picks the latest alpha, and the matching `vatly-api` alpha comes with it. Cargo never selects a pre-release for a requirement such as `"*"` or `"0.1"`, so let `cargo add` write the version. Then put `=` in front of the version it wrote in `Cargo.toml`, so `cargo update` cannot move you to a newer, possibly breaking alpha. Rust 1.85 or newer is required. The import name is `vatly_fluent`.

## Start a subscription checkout

```rust
use vatly_fluent::{CustomerProfile, Vatly};

let vatly = Vatly::api_only(api_key)?;
let checkout = vatly
    .subscription_builder(CustomerProfile::vatly_id(customer_id))
    .to_plan(plan_id)
    .with_trial_days(14)?
    .with_percentage_discount(20, Some("Launch"))
    .with_redirect_url_success("https://app.example.com/billing/return")
    .with_redirect_url_canceled("https://app.example.com/billing/canceled")
    .create()
    .await?;
// Redirect to checkout.links.checkout_url.href; confirm payment with webhooks.
```

## Wire your storage

Implement the traits in `vatly_fluent::storage` on your tables and hand them to `Wiring`. Anything you leave out stays in memory:

```rust
use std::sync::Arc;
use vatly_fluent::{Config, Vatly, Wiring};

let mut config = Config::new(api_key);
config.webhook_secret = Some(webhook_secret);
let vatly = Vatly::new(
    Wiring::new(config)
        .subscriptions(Arc::new(MySubscriptions))
        .orders(Arc::new(MyOrders))
        .customer_bindings(Arc::new(MyBindings))
        .webhook_calls(Arc::new(MyWebhookLog))
        .events(Arc::new(MyListeners)),
)?;
```

<table>
<thead>
  <tr>
    <th>
      Trait
    </th>
    
    <th>
      Your implementation does
    </th>
  </tr>
</thead>

<tbody>
  <tr>
    <td>
      <code>
        CustomerBindingRepository
      </code>
    </td>
    
    <td>
      Maps your customer IDs to Vatly customer IDs both ways, and notes unbound ones.
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        SubscriptionRepository
      </code>
      
      , <code>
        OrderRepository
      </code>
    </td>
    
    <td>
      Finds by Vatly ID, stores, and applies partial updates (<code>
        None
      </code>
      
       keeps the value).
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        ReversalRepository
      </code>
    </td>
    
    <td>
      Optional: stores refunds and chargebacks. A refund's <code>
        ReversalRecord::lines
      </code>
      
       name the order line and product each line reverses.
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        WebhookCallRepository
      </code>
    </td>
    
    <td>
      The delivery audit log, with personal data redacted.
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        EventDispatcher
      </code>
    </td>
    
    <td>
      Receives typed webhooks and created-record events after the built-in reactions.
    </td>
  </tr>
</tbody>
</table>

Enforce unique Vatly IDs and binding uniqueness in storage, and return an error on a storage failure so the delivery retries.

## Webhooks

```rust
match vatly.webhook_processor().handle(&body, signature).await {
    Ok(_) => 201,
    Err(vatly_fluent::Error::WebhookSecretNotConfigured) => 503,
    Err(vatly_fluent::Error::InvalidWebhookSignature | vatly_fluent::Error::WebhookModeMismatch { .. }) => 403,
    Err(_) => 500,
}
```

The processor verifies the signature, refuses the other mode's deliveries, records the call, stores orders, subscriptions and reversals, then dispatches. Redelivery is safe. The [module docs on docs.rs](https://docs.rs/vatly-fluent/latest/vatly_fluent/webhooks/) list each event's reaction.

## Change a subscription

```rust
let handle = vatly.find_subscription(&id).await?.unwrap();
let handle = handle.swap_without_charge("subscription_plan_pro").await?; // or swap_and_invoice, swap
handle.cancel().await?;          // the webhook stores the end date
let url = handle.update_billing_url(success, canceled).await?;
```
