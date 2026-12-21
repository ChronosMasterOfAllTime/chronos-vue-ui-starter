---
name: bdd-e2e-testing
description: Write Gherkin feature scenarios and Playwright BDD step definitions. Use for acceptance tests, browser regressions, user journeys, deterministic API fixtures, and debugging E2E failures.
---

# Acceptance tests with Playwright BDD

## Establish the acceptance contract

Read [Playwright configuration](../../../playwright.config.ts),
[shared steps](../../../test/e2e/specs/common/index.ts), and
[existing features](../../../test/e2e/specs/features/main/Workspace.feature).
Features are under `test/e2e/specs/**/*.feature`; step implementations are under
`test/e2e/specs/**/*.ts`. Generated tests are not the source of truth.

Describe observable behavior, not an implementation transcript. Use a short
Given/When/Then journey; use Scenario Outlines only for useful behavior variations.
Keep detailed calculations and validation combinations in unit tests.

## Implement scenarios and steps

1. Reuse existing step phrases before adding definitions. Use `createBdd` from
   `playwright-bdd` as neighboring steps do; do not add a separate Cucumber runner.
2. Prefer accessible role/name locators where meaningful. Preserve stable `data-cy`
   hooks and use the shared steps when they already express the interaction.
3. Use Playwright's awaited actions and web-first assertions. Never add fixed
   sleeps or hide failures with catch blocks, force clicks, or broad selectors.
4. Isolate browser context and data. Seed deterministic fixtures through an agreed
   test boundary; install route mocks before navigation triggers the request.
   Mock GraphQL operations by operation identity where possible.
5. Test the main successful journey plus meaningful failure/recovery states.
   Include keyboard, responsive, locale, and time-zone scenarios when changed.
6. Avoid real credentials and destructive calls to shared or production systems.
   Use a dedicated test identity/backend when a real integration is required.

## Generate, run, and diagnose

```sh
npm run test:e2e -- --grep "Search and create projects"
```

Replace the title selector with the changed scenario. This script runs `bddgen`
before Playwright; do not skip generation after editing features or steps.
The configured project is Chromium and scenarios tagged `@ignore` are excluded.
Do not add that tag to make a regression disappear.

If Chromium is missing, install it with `npx playwright install chromium`.
Install system dependencies only if needed and permitted; the documented
`npm run test:e2e:setup` also reinstalls npm dependencies and installs browser
system dependencies. Report environmental blockers rather than claiming success.

Vite runs on port 5173. Check what is already serving before reusing a local
server, and never terminate an unrelated process to free the port.
Inspect the failure output and retained trace before changing the test.
Do not commit `.features-gen/`, `test-results/`, or browser reports.

References: [Playwright, playwright-bdd, and Gherkin](../../../docs/frameworks.md#testing-and-quality).
