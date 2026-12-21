---
name: routing-state
description: Design Vue Router navigation and Pinia state. Use for new routes, deep links, URL filters, guards, shared stores, state persistence, and deciding where application state belongs.
---

# Route and state design

## Inspect and decide

Read [the router](../../../src/router/index.ts),
[store exports](../../../src/store/index.ts), and
[preferences](../../../src/store/preferences.ts).
Determine whether each value belongs in:

- Component/composable state: temporary UI and feature-local behavior.
- Route params/query: shareable resource identity, filters, sorting, and pagination.
- Pinia: state shared across unrelated components or routes.
- Server-data cache: fetched resources requiring cache semantics, if an existing
  client supports them. Do not duplicate that cache in Pinia without a reason.

Ask whether reload, back/forward navigation, and cross-tab changes must preserve
state. Do not add a persistence plugin just for convenience.

## Implement

1. Keep new route components lazy-loaded and route names stable. Validate and
   normalize route input, including invalid IDs and unknown filter values.
2. Use `RouterLink` or router navigation for internal links. Avoid manual history
   mutation and route/query watchers that repeatedly update each other.
3. Agree on unknown-route and unsaved-form behavior if the feature needs them.
   Prevent redirect loops; validate any externally supplied return destination.
4. Use guards for navigation UX only. API authorization belongs on the server.
5. Keep actions and derived getters in stores where appropriate; avoid copying
   reactive store properties into non-reactive locals.
6. Persist an explicit allowlist of non-sensitive values with documented defaults.
   Handle corrupt data, migrations, unavailable storage, and logout/account changes
   explicitly when persistence is introduced. Do not broaden unrelated storage code.
7. For deep links, coordinate host SPA rewrites and Vite/router base paths.

## Verify

- Exercise direct entry, reload, back/forward, invalid params, and query retention.
- Test store actions with isolated Pinia instances; distinguish real from stubbed
  actions. Mount route-dependent components with the existing helper's router option.
- Use browser tests for actual navigation, guard redirects, and persistence.
- Run targeted tests and `npm run validate:types`.

References: [Vue Router and Pinia](../../../docs/frameworks.md#application-core),
[deployment](../deployment/SKILL.md).
