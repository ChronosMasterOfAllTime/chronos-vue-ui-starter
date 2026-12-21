---
name: unit-testing
description: Write focused Vitest tests for Vue components, Pinia stores, composables, and utilities. Use for regressions, mocked API behavior, test isolation, or this repository's Vapor-compatible mount helper.
---

# Unit and component tests

## Use the repository's runtime

Read [Vitest configuration](../../../vite.config.ts),
[the mount helper](../../../test/unit/testhelper.ts), and
[a component test](../../../test/unit/views/HelloWorld.spec.ts).
Tests use Vitest globals and happy-dom.

This repo aliases Vue to its experimental Vapor-enabled browser runtime and
installs `vaporInteropPlugin`. Vue Test Utils' VDOM wrapper cannot mount Vapor
roots here. Use `mountComponent` for application components; it returns
`{ element, unmount }`, not a Vue Test Utils wrapper. Check current compatibility
before following upstream examples.

## Write behavior-focused tests

1. Put tests under `test/unit/` beside the relevant existing test grouping.
   Select cases that fail without the intended change: success, meaningful failure,
   and the edge case driving the fix.
2. For components, import `mountComponent` from `@test/unit/testhelper`.
   Query `mounted.element`, dispatch DOM events, and unmount in cleanup.
3. The helper supplies real Pinia by default. Its third argument configures
   testing Pinia; actions are stubbed by default there. Set `stubActions: false`
   when testing actual action behavior. The fourth argument installs the router.
4. Use `nextTick` for appropriate Vue updates, but verify reactive user journeys
   in Playwright when the Vapor/browser behavior cannot be modeled by happy-dom.
   Never weaken a failed assertion just to make the test pass.
5. For store-only tests, create and activate a fresh Pinia per test.
   Mock the external boundary, not the action or calculation being tested.
6. Restore spies, globals, fake timers, storage, and mounted DOM between tests.
   Use fixed clocks for time-dependent code and await asynchronous work explicitly.
7. Do not call real services, embed credentials, use arbitrary sleeps, or assert
   large implementation snapshots. Avoid tests of constants and framework behavior.

## Run and interpret

```sh
npx vitest run test/unit/views/HelloWorld.spec.ts
```

Replace the example path with the affected files and combine related selectors
in one run. Escalate to `npm test` when changes affect shared infrastructure;
use `npm run coverage` when coverage is relevant. happy-dom is not evidence of
real layout, contrast, keyboard focus, or browser interoperability.

Tie tests to acceptance criteria, but keep Gherkin for browser behavior rather
than introducing a second unit-test runner.

References: [Vitest, Pinia testing, and Vue Test Utils](../../../docs/frameworks.md#testing-and-quality),
[BDD and E2E](../bdd-e2e-testing/SKILL.md).
