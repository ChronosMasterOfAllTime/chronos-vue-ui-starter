---
name: performance
description: Measure and improve Vue app loading, rendering, and interaction performance. Use for slow routes, large bundles or lists, network waterfalls, Core Web Vitals, and performance budgets.
---

# Measure before optimizing

## Define the problem

Identify the slow user journey, target devices/network, representative data
volume, and measurable acceptance threshold. Reproduce in a production build:
`npm run build`, then `npm run serve`.
Do not equate development-server behavior with production performance.

Record a baseline using browser performance/network tools and appropriate lab
or field metrics. Distinguish startup cost, backend latency, rendering, and
interaction delay. Use sanitized representative data.

## Make the smallest measured improvement

- Preserve lazy route imports in [the router](../../../src/router/index.ts).
  Check whether new dependencies defeat splitting or import whole libraries.
- Use existing typed SVG icon imports and appropriate image sizing/loading.
  Avoid preloading everything; prioritize the actual critical path.
- Address request waterfalls and unnecessary refetching at the data boundary.
  Define cache invalidation rather than treating stale data as an optimization.
- Measure large-list costs before adding pagination or virtualization.
  Preserve keyboard, screen-reader, and browser-find behavior where relevant.
- Keep derived state appropriately computed and avoid redundant watchers.
  Do not add memoization or manual reactivity escapes without evidence.
- Consider lazy locale bundles for i18n; preserve correct fallback loading.
- Use a bundle analyzer only when existing build/browser output is insufficient
  and the dependency is justified.

## Verify improvement and behavior

Repeat the same scenario under comparable conditions, recording before/after
measurements and remaining uncertainty. Meet the agreed threshold, not just a
smaller build number. Lab results are not field Core Web Vitals.

Run regression tests for changed behavior and check loading/error states,
accessibility, navigation, and data freshness. Run `npm run build` and inspect
output warnings. Do not remove tests, validation, or accessibility to win a metric.
Stop preview helpers started only for the measurement.

References: [Vue performance and web performance](../../../docs/frameworks.md#performance),
[Vite build configuration](../../../docs/frameworks.md#application-core).
