# Agent-assisted development

This starter includes repository-local [Agent Skills](https://agentskills.io/specification)
in [`.github/skills/`](../.github/skills/). Each skill has a `SKILL.md` with a
discoverable name/description, questions to resolve, implementation guidance,
and verification steps.

These are instructions, not installed application integrations. Adding the skills
does not add Axios, GraphQL clients/code generators, authentication, telemetry,
Vue I18n, Temporal polyfills, axe, upload storage, or offline/realtime infrastructure
to the application. No MCP server is required.

## Get started

1. Use an agent/client that supports repository skills in `.github/skills/`.
   Discovery and invocation depend on the client; see
   [Copilot's skills documentation](https://docs.github.com/en/copilot/concepts/customizations/agent-skills).
2. Start with a concrete journey, for example:
   "Use app-discovery to help me turn this starter into a booking app. We have
   a REST backend and need English, Arabic, and venue-local recurring schedules."
3. Answer only the questions needed to choose the next implementation step.
   The agent should reuse your decisions rather than re-running onboarding.
4. Ask for the implementation, for example:
   "Use build-feature and date-time to add booking creation, with unit tests
   and a Gherkin scenario covering the DST overlap policy we agreed on."
5. Review the diff and reported validation. A skill is guidance, not a guarantee
   that a client loaded it or that a feature was tested.

If automatic discovery is unavailable, explicitly provide the relevant `SKILL.md`
as context using your client's supported mechanism. Slash-command availability
is client-specific.

## Choose a skill

Supporting clients use each skill's name/description to find relevant workflows.
The [agent instructions](../.github/copilot-instructions.md#skill-selection)
also contain a lightweight intent map. No separate router skill, orchestration
service, or requirement to load all 23 skill bodies is needed.

1. Choose one primary skill for the requested outcome. For example, diagnosing
   an existing broken flow starts with debugging, not new-app onboarding.
2. Prefer a specific skill over the generic feature workflow when the task has
   a clear specialty. Add only the supporting skills needed by the actual change.
3. Read referenced material on demand. A reference link is not a request to
   activate every linked skill recursively.
4. Reuse established decisions; ask only when missing information would change
   implementation. If no skill fits, work from repository conventions rather than
   forcing a match.
5. Distinguish reading instructions from client-native activation. Automatic
   selection depends on the client and is not guaranteed by this documentation.

| Example request | Primary skill | Possible support, only as needed |
| --- | --- | --- |
| "This search shows results from the previous query." | `debugging` | `api-integration`, `unit-testing` |
| "Generate types from our OpenAPI schema." | `api-contracts` | `api-integration` |
| "Apply these pasted light/dark colors." | `branding` | `accessibility` |
| "Replace the Chronos demos with my app." | `customize-starter` | `branding`, `routing-state` |
| "Add a CSV export and select-all filtered rows." | `data-heavy-ui` | `file-handling`, `security-privacy` |
| "Add upload cancellation and progress." | `file-handling` | `api-integration`, `bdd-e2e-testing` |
| "Show live changes and recover after disconnect." | `resilience-realtime` | `api-integration`, `unit-testing` |
| "Report production errors without personal data." | `observability` | `security-privacy` |
| "Build venue-local recurring appointments." | `date-time` | `build-feature`, `internationalization`, `bdd-e2e-testing` |

## Skill catalog

| Skill | When to use it |
| --- | --- |
| [app-discovery](../.github/skills/app-discovery/SKILL.md) | Onboarding, backend questions, SPA/MPA/SSR decisions, and the first vertical slice. |
| [customize-starter](../.github/skills/customize-starter/SKILL.md) | Replace agreed demo content, names, routes, assets, and metadata without a toolchain rewrite. |
| [build-feature](../.github/skills/build-feature/SKILL.md) | Deliver a complete workflow with UI, state, failures, and tests. |
| [debugging](../.github/skills/debugging/SKILL.md) | Reproduce broken behavior, isolate the cause, and verify a focused regression fix. |
| [api-integration](../.github/skills/api-integration/SKILL.md) | REST/GraphQL, Fetch versus Axios, contracts, cancellation, and network mocks. |
| [api-contracts](../.github/skills/api-contracts/SKILL.md) | Generate types from OpenAPI/GraphQL and verify schema drift and runtime boundaries. |
| [routing-state](../.github/skills/routing-state/SKILL.md) | Routes, URL state, Pinia, navigation, and persistence. |
| [ui-forms](../.github/skills/ui-forms/SKILL.md) | Themed responsive UI, validation, submission, and accessible forms. |
| [branding](../.github/skills/branding/SKILL.md) | Accept pasted palettes/theme tokens and map them into custom styles and Naive UI, with light/dark and contrast checks. |
| [data-heavy-ui](../.github/skills/data-heavy-ui/SKILL.md) | Tables, filtering/sorting/pagination, selection, bulk actions, and export semantics. |
| [file-handling](../.github/skills/file-handling/SKILL.md) | Uploads, progress, previews, cancellation, cleanup, and downloads. |
| [resilience-realtime](../.github/skills/resilience-realtime/SKILL.md) | Reconnection, missed/duplicate events, optimistic writes, offline limits, and conflicts. |
| [unit-testing](../.github/skills/unit-testing/SKILL.md) | Vitest, isolated stores, utilities, and Vapor-compatible component mounts. |
| [bdd-e2e-testing](../.github/skills/bdd-e2e-testing/SKILL.md) | Gherkin features, reusable Playwright steps, and real browser journeys. |
| [accessibility](../.github/skills/accessibility/SKILL.md) | Keyboard/focus, WCAG targets, manual checks, and optional axe scans. |
| [authentication](../.github/skills/authentication/SKILL.md) | Provider integration, sessions, permissions, and logout/account boundaries. |
| [security-privacy](../.github/skills/security-privacy/SKILL.md) | Defensive safe rendering, data minimization, browser/server boundaries, CSP, and consent. |
| [observability](../.github/skills/observability/SKILL.md) | Privacy-safe diagnostics, error reporting, correlation, and private source-map handling. |
| [internationalization](../.github/skills/internationalization/SKILL.md) | Locale messages, plurals, RTL, formatting, and language switching. |
| [date-time](../.github/skills/date-time/SKILL.md) | Instants versus dates, IANA zones, DST, recurrence, and scheduling tests. |
| [performance](../.github/skills/performance/SKILL.md) | Measured loading/rendering improvements and performance budgets. |
| [deployment](../.github/skills/deployment/SKILL.md) | Static hosting, environment configuration, deep links, and release checks. |
| [maintain-starter](../.github/skills/maintain-starter/SKILL.md) | Framework compatibility, tooling upgrades, and keeping instructions current. |

Use the [official framework references](frameworks.md) on demand rather than
loading every framework's documentation for every task.

## Bring your own brand colors

Ask your agent to use `branding`, then paste your palette as labeled colors, CSS
variables, JSON tokens, or an existing theme excerpt. For example:

> Use branding to apply this palette to the app's custom styles and Naive UI.
> Primary: #2457D6; background: #FFFFFF; text: #17202A.
> This is my light palette; keep the existing dark palette for now.
> Show me the role mapping and ask before deriving missing colors.

The skill clarifies ambiguous roles and missing modes, preserves supplied colors
unless changes are approved, and verifies accessible pairings. It does not create
a runtime theme editor or change logos/fonts unless requested.

## Feature lifecycle checklist

For every changed user action, establish these outcomes before calling it complete.
Apply only relevant items, but do not assume the happy path is the whole contract.

| Question | Required decision/evidence |
| --- | --- |
| What happens when it fails? | Visible feedback, retained user input, recovery/retry behavior, and partial-success semantics where relevant. |
| What happens when cancelled or navigated away? | Cleanup, stale-response prevention, draft retention policy, and whether server-side work can actually be cancelled. |
| What happens when attempted twice? | Duplicate-submit behavior and server idempotency/reconciliation where writes require it. |
| What if the server committed but the response was lost? | Represent uncertainty and reconcile before replaying a write; a timeout or abort is not proof of rollback. |
| What if a newer edit, account, or tenant replaces this context? | Prevent old requests, events, or optimistic rollbacks from modifying the new context. |

Add focused unit/browser cases for the failure modes introduced by the change,
not a blanket matrix for every feature. Keep cancellation distinct from unexpected
failure, and do not replace errors with success-shaped fallback data.

## Design principles

- **Ask before consequential choices.** Do not silently convert the SPA, choose an
  identity provider, install a client library, or resolve ambiguous scheduling policy.
- **Reuse before adding.** Existing routing, state, UI, testing, and styling patterns
  come first. Optional integrations must solve an actual requirement.
- **Separate concerns.** GraphQL is independent of Fetch/Axios; language is
  independent of time zone/currency; client guards are not server authorization.
- **Ship behavior, not just components.** Include pending/error/empty states,
  accessible interactions, and meaningful acceptance coverage. Use the lifecycle
  checklist for failure, cancellation, and duplicate-action behavior.
- **Respect the runtime.** This repo's experimental Vue/Vapor/content-mapper setup
  differs from conventional Vue tutorials. Read local configuration first.
- **Verify honestly.** State which checks actually ran and what could not be
  verified. Automated accessibility scans are not certification.

## Maintaining these skills

Keep required frontmatter (`name` and `description`) valid and match `name` to the
directory. Descriptions should say when to use the skill; keep bodies focused
and link detailed official references instead of copying vendor documentation.
Use relative paths from the skill directory.

When scripts, dependencies, helpers, or configuration change, update directly
affected recipes and links. Review skills against the actual code, not just other
prose. Check local links and metadata after documentation changes; app tests are
needed only when application behavior or executable configuration changes.
