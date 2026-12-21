---
name: build-feature
description: Implement a complete Vue application feature from acceptance criteria. Use when adding a page, workflow, component, or user-facing behavior with routing, state, and tests.
---

# Build a vertical feature

## Before editing

Read [the project guide](../../copilot-instructions.md) and
[contributor patterns](../../../CONTRIBUTING.md). Trace the closest existing
feature, its consumers, and its tests. Clarify missing behavior that would change
the implementation; reuse known app-discovery decisions.

Define a small acceptance checklist: successful journey, invalid input,
loading/empty/error states, responsive and keyboard behavior, and persistence.
For networked or localized features, include contract, language, and time-zone
expectations. Do not silently add an API, identity provider, or new framework.

Apply the [shared lifecycle checklist](../../../docs/agent-skills.md#feature-lifecycle-checklist):
what happens on failure, cancellation/navigation away, and a duplicate attempt?
For writes, distinguish an unknown server outcome from a confirmed failure;
aborting a request does not undo committed work.

## Implement

1. Keep pages in `src/views/`, reusable UI in `src/components/`, and routes in
   [the router](../../../src/router/index.ts) with lazy imports.
2. Use `<script setup lang="ts">` and `@/` source imports. Follow the actual
   runtime and neighboring component patterns, including Vapor interoperability.
3. Keep transient state local; use Pinia only for genuinely shared state.
   Persist only agreed preferences, not secrets or arbitrary server responses.
4. Reuse Naive UI, theme variables, and the typed global icon registry.
   Preserve existing `data-cy` selectors.
5. Implement explicit pending/success/failure behavior. Prevent duplicate writes,
   stale async updates, and unhandled errors. Do not fake successful responses.
6. Select only relevant supporting skills using the
   [selection guide](../../../docs/agent-skills.md#choose-a-skill); do not load the
   whole catalog or duplicate infrastructure.

## Verify and hand off

- Add focused Vitest cases for changed logic and Playwright BDD coverage for
  important user journeys. Use this repo's direct-mount helper for Vapor components.
- Run the smallest relevant test selection, then `npm run validate:types` and
  `npm run build` when application code changes require them.
- Check light/dark themes, keyboard use, and narrow layouts for visual changes.
- Keep generated output out of source control. Review the diff for unrelated edits.
- Report behavior delivered, checks actually run, and remaining limitations.

References: [Vue and TypeScript](../../../docs/frameworks.md#application-core),
[UI](../../../docs/frameworks.md#ui-and-styling), and
[testing](../../../docs/frameworks.md#testing-and-quality).
