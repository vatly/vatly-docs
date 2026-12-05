#!/usr/bin/env bash
set -euo pipefail

# All source checkouts are snapshots of their current default branch. A dispatch
# is only a wake-up signal, never a selector for which packages to regenerate.
node scripts/transform-sdk-docs.mjs tmp/sdk-repo/docs content/3.packages/1.php
node scripts/transform-js-docs.mjs tmp/fluent-php-repo/docs content/3.packages/2.fluent-php vatly/vatly-fluent-php
node scripts/transform-laravel-docs.mjs tmp/laravel-repo/docs content/3.packages/3.laravel
node scripts/transform-js-docs.mjs tmp/js-repo/docs content/3.packages/4.javascript vatly/vatly-api-js
node scripts/transform-js-docs.mjs tmp/fluent-js-repo/docs content/3.packages/5.fluent-js vatly/vatly-fluent-js
node scripts/transform-js-docs.mjs tmp/python-repo/docs content/3.packages/6.python vatly/vatly-api-python
node scripts/transform-js-docs.mjs tmp/fluent-python-repo/docs content/3.packages/7.fluent-python vatly/vatly-fluent-python
node scripts/transform-js-docs.mjs tmp/django-repo/docs content/3.packages/8.django vatly/vatly-django
node scripts/transform-js-docs.mjs tmp/fluentcart-repo/docs content/3.packages/10.fluentcart vatly/vatly-fluentcart-wp
node scripts/transform-js-docs.mjs tmp/pmpro-repo/docs content/3.packages/11.pmpro vatly/vatly-pmpro
node scripts/transform-js-docs.mjs tmp/rust-repo/docs/vatly-api content/3.packages/12.rust vatly/vatly-rust
node scripts/transform-js-docs.mjs tmp/rust-repo/docs/vatly-fluent content/3.packages/13.fluent-rust vatly/vatly-rust
node scripts/transform-js-docs.mjs tmp/rust-repo/docs/vatly-laravel-rust content/3.packages/14.laravel-rust vatly/vatly-rust
if [[ "${SYNC_BETTER_AUTH_DOCS:-}" == true ]]; then
  node scripts/transform-js-docs.mjs tmp/better-auth-repo/docs content/3.packages/9.better-auth vatly/vatly-better-auth-js
fi
node scripts/generate-sitemap.mjs
