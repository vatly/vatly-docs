import { computed } from 'vue'
import { useAppConfig, useRoute } from '#imports'

interface PackageRepo {
  /** Route-path prefix for this package's pages. */
  prefix: string
  /** GitHub repo that owns the source markdown. */
  url: string
  /** Branch the docs are synced from. */
  branch: string
  /** Directory within the repo that holds the source markdown. */
  docsDir: string
  /**
   * Maps a page's slug (the last route segment) to its source markdown
   * filename in the repo. The sync pipeline lowercases the source basename
   * for the route, so this is the inverse of that — see
   * `scripts/transform-*-docs.mjs` (their `ORDER` maps list the source files).
   */
  files: Record<string, string>
}

/**
 * Package docs that are *not* authored in this repo but synced in from an
 * external package repository. Keep in sync with the repos pulled by
 * `.github/workflows/sync-sdk-docs.yml` and the file lists in
 * `scripts/transform-{sdk,laravel}-docs.mjs`.
 */
const PACKAGE_REPOS: PackageRepo[] = [
  {
    prefix: '/packages/php',
    url: 'https://github.com/Vatly/vatly-api-php',
    branch: 'main',
    docsDir: 'docs',
    files: {
      readme: 'README.md',
      customers: 'Customers.md',
      checkouts: 'Checkouts.md',
      subscriptions: 'Subscriptions.md',
      subscriptionplans: 'SubscriptionPlans.md',
      orders: 'Orders.md',
      refunds: 'Refunds.md',
      oneoffproducts: 'OneOffProducts.md',
      chargebacks: 'Chargebacks.md',
      webhooks: 'Webhooks.md',
    },
  },
  {
    prefix: '/packages/laravel',
    url: 'https://github.com/Vatly/vatly-laravel',
    branch: 'main',
    docsDir: 'docs',
    files: {
      readme: 'README.md',
      customers: 'Customers.md',
      checkouts: 'Checkouts.md',
      subscriptions: 'Subscriptions.md',
      orders: 'Orders.md',
      webhooks: 'Webhooks.md',
      comparison: 'Comparison.md',
      'migrating-to-vatly': 'Migrating-to-Vatly.md',
      // Source file is lowercase (docs/configuration.md), unlike the
      // PascalCase siblings — the edit link must match the real filename.
      configuration: 'configuration.md',
    },
  },
  {
    prefix: '/packages/javascript',
    url: 'https://github.com/vatly/vatly-api-js',
    branch: 'main',
    docsDir: 'docs',
    files: {
      readme: 'README.md',
      api: 'API.md',
      customers: 'Customers.md',
      checkouts: 'Checkouts.md',
      subscriptions: 'Subscriptions.md',
      subscriptionplans: 'SubscriptionPlans.md',
      orders: 'Orders.md',
      refunds: 'Refunds.md',
      oneoffproducts: 'OneOffProducts.md',
      chargebacks: 'Chargebacks.md',
      webhooks: 'Webhooks.md',
    },
  },
  {
    prefix: '/packages/fluent-js',
    url: 'https://github.com/vatly/vatly-fluent-js',
    branch: 'main',
    docsDir: 'docs',
    files: {
      readme: 'README.md',
    },
  },
  {
    prefix: '/packages/fluent-php',
    url: 'https://github.com/vatly/vatly-fluent-php',
    branch: 'main',
    docsDir: 'docs',
    files: {
      'webhook-flow': 'webhook-flow.md',
      'host-owns-its-tables': 'recipes/host-owns-its-tables.md',
    },
  },
  {
    prefix: '/packages/python',
    url: 'https://github.com/vatly/vatly-api-python',
    branch: 'main',
    docsDir: 'docs',
    files: {
      readme: 'README.md', api: 'API.md', customers: 'Customers.md',
      checkouts: 'Checkouts.md', subscriptions: 'Subscriptions.md',
      subscriptionplans: 'SubscriptionPlans.md', orders: 'Orders.md',
      refunds: 'Refunds.md', oneoffproducts: 'OneOffProducts.md',
      chargebacks: 'Chargebacks.md', webhooks: 'Webhooks.md', development: 'Development.md',
    },
  },
  {
    prefix: '/packages/fluent-python',
    url: 'https://github.com/vatly/vatly-fluent-python',
    branch: 'main',
    docsDir: 'docs',
    files: {
      readme: 'README.md', checkouts: 'Checkouts.md', configuration: 'Configuration.md',
      coreconcepts: 'CoreConcepts.md', customerportal: 'CustomerPortal.md',
      customers: 'Customers.md', orders: 'Orders.md', porting: 'Porting.md',
      subscriptions: 'Subscriptions.md', testing: 'Testing.md', webhooks: 'Webhooks.md',
    },
  },
  {
    prefix: '/packages/django',
    url: 'https://github.com/vatly/vatly-django',
    branch: 'main',
    docsDir: 'docs',
    files: {
      readme: 'README.md', billing: 'Billing.md', configuration: 'Configuration.md',
      development: 'Development.md', webhooks: 'Webhooks.md',
    },
  },
  {
    prefix: '/packages/fluentcart',
    url: 'https://github.com/vatly/vatly-fluentcart-wp',
    branch: 'main',
    docsDir: 'docs',
    files: { readme: 'README.md', 'merchant-of-record': 'merchant-of-record.md' },
  },
  {
    prefix: '/packages/pmpro',
    url: 'https://github.com/vatly/vatly-pmpro',
    branch: 'main',
    docsDir: 'docs',
    files: { readme: 'README.md' },
  },
  {
    prefix: '/packages/rust',
    url: 'https://github.com/vatly/vatly-rust',
    branch: 'main',
    docsDir: 'docs/vatly-api',
    files: { readme: 'README.md' },
  },
  {
    prefix: '/packages/fluent-rust',
    url: 'https://github.com/vatly/vatly-rust',
    branch: 'main',
    docsDir: 'docs/vatly-fluent',
    files: { readme: 'README.md' },
  },
  {
    prefix: '/packages/laravel-rust',
    url: 'https://github.com/vatly/vatly-rust',
    branch: 'main',
    docsDir: 'docs/vatly-laravel-rust',
    files: { readme: 'README.md' },
  },
]

export interface PageSource {
  /** Repo that owns the page being viewed — used by the header "GitHub" link. */
  repoUrl: string
  /** Target for the "Report an issue" link. */
  issuesUrl: string
  /**
   * Target for the "Edit this page" link on synced package pages, or `null`
   * for core pages so the caller falls back to the docus default content-path
   * edit link.
   */
  editUrl: string | null
}

/**
 * Resolve where the page currently being viewed actually lives, so the
 * "view source / contribute" affordances (header link, edit link, report link)
 * point at the right repository.
 *
 * Most pages live in the core `vatly-docs` repo (`appConfig.github`), but the
 * package reference pages are synced from their SDK repos — for those, the
 * links target the package repo (and the exact source file, for editing).
 * Reactive to the current route, so links update on client-side navigation.
 */
export function useSourceRepo() {
  const route = useRoute()
  const appConfig = useAppConfig()

  return computed<PageSource>(() => {
    const pkg = PACKAGE_REPOS.find(
      repo => route.path === repo.prefix || route.path.startsWith(`${repo.prefix}/`),
    )

    if (pkg) {
      const slug = route.path.replace(/\/$/, '').split('/').pop() || ''
      const file = pkg.files[slug]

      return {
        repoUrl: pkg.url,
        issuesUrl: `${pkg.url}/issues/new/choose`,
        // Deep-link to the exact source file when known, otherwise drop the
        // contributor in the repo's docs directory.
        editUrl: file
          ? `${pkg.url}/edit/${pkg.branch}/${pkg.docsDir}/${file}`
          : `${pkg.url}/tree/${pkg.branch}/${pkg.docsDir}`,
      }
    }

    // Core docs repo. Guard the same way the theme does — `github` can be `false`.
    const coreUrl = appConfig.github && appConfig.github.url ? appConfig.github.url : ''
    return {
      repoUrl: coreUrl,
      issuesUrl: coreUrl ? `${coreUrl}/issues/new/choose` : '',
      // null → caller uses the docus default (content-path) edit link.
      editUrl: null,
    }
  })
}
