---
name: debugging
description: Reproduce and fix application bugs, failed tests, and Vue runtime or network errors. Use when existing behavior is broken or unexpected; use performance for measured speed improvements and maintain-starter for planned dependency upgrades.
---

# Debug from evidence

## Reproduce first

Read [the project guide](../../copilot-instructions.md), the affected code, and
the smallest relevant test. Establish expected versus actual behavior, exact
steps, environment, frequency, and the first known failing boundary.
Ask for sanitized errors or a minimal reproduction when evidence is missing.
Do not request tokens, production user data, or full unsanitized network captures.

Check the worktree and current scripts before editing. Distinguish application
failure from a missing dependency/browser, an occupied port, stale generated BDD
tests, or a request to an unavailable backend. Do not stop unrelated processes.

## Isolate the cause

1. Reproduce with the smallest relevant test or browser journey. Record the
   actual console error, failed assertion, or request/response contract.
2. Follow the data/event flow directly. Separate view rendering, reactive state,
   router behavior, network transport, server response, and persistence.
3. Form a specific hypothesis and change one relevant variable at a time.
   Use breakpoints or narrowly scoped diagnostics; remove temporary logging.
4. This starter uses experimental Vapor, a runtime alias, interoperability plugins,
   and a direct-mount test helper. Verify local configuration before applying
   conventional Vue Test Utils or compiler advice. Prefer browser evidence for
   reactive journeys happy-dom cannot model.
5. Inspect HTTP status and body semantics rather than treating every failure as
   CORS. Compare source maps/build modes only when relevant to the reproduction.
6. If timing or state races are involved, apply the
   [feature lifecycle checklist](../../../docs/agent-skills.md#feature-lifecycle-checklist),
   including stale responses and unknown write outcomes.

## Fix and verify

- Add a regression test that fails for the actual bug where practical, then make
  the smallest root-cause fix. Do not mask errors, weaken assertions, or disable
  validation to turn the test green.
- Rerun the same reproduction and neighboring targeted tests. Use
  `npm run validate:types` and `npm run build` for application changes as appropriate.
- Use [performance](../performance/SKILL.md) when the outcome is a measured latency
  or rendering target; use [maintain-starter](../maintain-starter/SKILL.md) for a
  deliberate toolchain migration, not an unexplained broad upgrade.
- Report the cause, fix, checks run, and anything still unverified. If blocked,
  state the concrete evidence and next missing input instead of guessing.

References: [debugging and observability](../../../docs/frameworks.md#debugging-and-observability),
[unit tests](../unit-testing/SKILL.md), and [browser tests](../bdd-e2e-testing/SKILL.md).
