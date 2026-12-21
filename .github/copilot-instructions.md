# Project guide

## Architecture

- This is a Vue 3 + TypeScript Vite SPA. `src/main.ts` installs `vaporInteropPlugin`, Vue Router, Pinia, and the `globalComponents` plugin before mounting `src/App.vue`.
- `src/App.vue` provides the responsive shell, account menu, route transitions, and Naive UI theme provider. Theme preference (`light`, `system`, `dark`) and profile/workspace settings live in `src/store/preferences.ts`; theme overrides live in `src/lib/theme.ts`.
- Routes live in `src/router/index.ts`: Overview (`src/views/HelloWorld.vue`), Projects, Activity, and Settings are lazy-loaded examples. Shared counter state lives in `src/store/main.ts`; stores are exported through `src/store/index.ts`.
- Use the `@/` alias for `src/` imports. Vue components use `<script setup lang="ts">`; existing styles combine Tailwind utilities with Sass.
- `src/components/global/index.ts` installs vendor plugins. Add globally used Naive UI components to `src/components/global/vendor/naive.ts`; typed Font Awesome SVG icons are registered via the enum and icon map in `src/components/global/vendor/icons.ts`.
- Global styles enter through `src/styles/index.sass`; Tailwind is configured in `src/styles/vendor/_tailwind.css` and processed by the Vite PostCSS plugin. Dark utilities are used alongside the root `dark` class.

## Workflows

- Install dependencies with `npm install`. `npm run dev` starts Vite on port 5173; `npm run build` runs `npm run validate:types` before the production build, and `npm run serve` previews it.
- `npm run validate:types` runs `tsc --noEmit --runExternalCode` using the Vue content mapper configured in `tsconfig.json`. The experimental Vue/Vapor setup requires compatibility checks before following conventional Vue tooling examples.
- `npm test` runs Vitest once; `npm run test:watch` watches, and `npm run coverage` generates V8 coverage. Run one file with `npx vitest run test/unit/views/HelloWorld.spec.ts`.
- Vitest uses `happy-dom` and globals in `vite.config.ts`. Use `mountComponent` from `test/unit/testhelper.ts` to install global components and a real Pinia; pass testing options for `createTestingPinia`, or `useRouter = true` when a router is needed. The helper uses a direct app mount and returns `{ element, unmount }`, not a Vue Test Utils wrapper. Use Playwright for reactive user flows that cannot be modeled by the Vapor unit-test setup.
- `npm run test:e2e` runs Playwright BDD: it generates Playwright tests from Gherkin, starts Vite through `playwright.config.ts`, and executes the Chromium project.
- Feature files live under `test/e2e/specs/**/*.feature`; step implementations live beside them or in `test/e2e/specs/common/index.ts`. Preserve `data-cy` selectors for stable Playwright locators.
- Scenarios tagged `@ignore` are excluded by the Playwright config. Traces are retained on failure; inspect the current configuration before assuming screenshots or other artifacts are enabled.
- `npm run lint` runs Biome checks with fixes over `src`, `test`, and the Vite/Playwright configs. `npm run format` runs `biome format --write .`; both modify files.

## Agent skills

- Task-specific skills live in `.github/skills/<name>/SKILL.md`. Use the relevant skill when supported by the agent client; see [the catalog](../docs/agent-skills.md) and [official framework references](../docs/frameworks.md).
- For a new application, start with `app-discovery`: establish the backend (none/REST/GraphQL), SPA/MPA/SSR needs, identity, hosting, accessibility, locales, and time semantics progressively. Reuse answers rather than repeatedly asking.
- Optional integrations are not installed merely because a skill documents them. Ask before consequential architecture/dependency choices and follow existing patterns first.
- Keep language, currency, and time zone independent. Distinguish instants, date-only values, and zoned schedules; clarify DST policy rather than silently guessing.
- For feature work, establish what happens on failure, cancellation/navigation away, and duplicate attempts. Use [the shared lifecycle checklist](../docs/agent-skills.md#feature-lifecycle-checklist); aborting a request does not undo a server write.

### Skill selection

Use the client's skill names/descriptions to select one primary skill by the
requested outcome. Add supporting skills only for work actually involved, loading
their bodies/references when needed, not every linked skill. Reuse decisions from
the conversation. If the task is clear, do not restart app discovery.

| Requested outcome | Start with |
| --- | --- |
| Scope a new application or architecture | `app-discovery` |
| Replace starter/demo content; upgrade the toolchain | `customize-starter` for app content; `maintain-starter` for tooling |
| Fix broken behavior; meet a performance target | `debugging` for correctness; `performance` for measured speed |
| Deliver a general feature or workflow | `build-feature` |
| Generate schema-based API types; connect requests | `api-contracts` for schemas/codegen; `api-integration` for transport |
| Apply pasted brand colors; build forms/layouts | `branding` for palettes; `ui-forms` for UI behavior |
| Design routes/Pinia; integrate sign-in | `routing-state` for navigation/state; `authentication` for sessions |
| Handle tables/bulk actions; uploads; live/offline updates | `data-heavy-ui`; `file-handling`; `resilience-realtime`, respectively |
| Translate/RTL; schedule across zones; fix a11y | `internationalization`; `date-time`; `accessibility`, respectively |
| Add unit tests; Gherkin/browser acceptance tests | `unit-testing`; `bdd-e2e-testing`, respectively |
| Add telemetry; defensive data/privacy controls; release hosting | `observability`; `security-privacy`; `deployment`, respectively |

For overlaps, prefer the specific outcome over `build-feature` and use the latter
as supporting guidance for a complete slice when needed. See
[selection examples](../docs/agent-skills.md#choose-a-skill). This is documentation
guidance, not a runtime router or a requirement for MCP. Skill loading depends on
client support; never claim a skill was activated if it was only read as context.
