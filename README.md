![validation status](https://github.com/ChronosMasterOfAllTime/vue-vite-tw-ts/actions/workflows/validate.yml/badge.svg)
<br />
[![FOSSA Status](https://app.fossa.com/api/projects/git%2Bgithub.com%2FChronosMasterOfAllTime%2Fvue-vite-tw-ts.svg?type=small)](https://app.fossa.com/projects/git%2Bgithub.com%2FChronosMasterOfAllTime%2Fvue-vite-tw-ts?ref=badge_small)

# Vue 3 + Typescript + Vite

This template should help get you started developing with Vue 3 and Typescript in Vite. The template uses Vue 3 `<script setup>` SFCs, check out the [script setup docs](https://v3.vuejs.org/api/sfc-script-setup.html#sfc-script-setup) to learn more.

## Included examples

- **Overview** demonstrates shared Pinia state, an interactive progress indicator, and responsive layout.
- **Projects** demonstrates search, status filters, and creating a project.
- **Activity** demonstrates categorized activity feeds and routed links.
- **Settings** demonstrates profile/workspace forms, persisted notifications, and a Light/System/Dark theme preference.
- The sidebar, account menu, route transitions, and mobile navigation are ready to extend.

## Recommended IDE Setup

- [VSCode](https://code.visualstudio.com/) + [Volar](https://marketplace.visualstudio.com/items?itemName=johnsoncodehk.volar)

## Type Support For `.vue` Imports in TS

Since TypeScript cannot handle type information for `.vue` imports, they are shimmed to be a generic Vue component type by default. In most cases this is fine if you don't really care about component prop types outside of templates. However, if you wish to get actual prop types in `.vue` imports (for example to get props validation when using manual `h(...)` calls), you can enable Volar's `.vue` type support plugin by running `Volar: Switch TS Plugin on/off` from VSCode command palette.

## Getting started

- Install [node LTS](https://nodejs.org/en/download/)
  - Node 26.x is used in CI
- Run `npm install` in the repository root to install dependencies

## Develop with an agent

The starter includes 23 task-focused [agent skills](docs/agent-skills.md) for
onboarding, feature development, APIs, UI/state, branding, testing, accessibility,
authentication, internationalization, time zones, performance, and deployment.
Start by asking your agent to use `app-discovery`; it will clarify your backend,
application architecture, and requirements before recommending integrations.
For existing apps, use the [skill-selection guide](docs/agent-skills.md#choose-a-skill)
to start with the right specialty, including debugging, API contracts, telemetry,
security/privacy, data-heavy UI, files, realtime recovery, or demo customization.
Supporting clients can select by skill descriptions; no separate router or MCP
server is required.

To apply your own colors, ask your agent to use `branding` and paste your palette
or theme tokens. It will clarify color roles and light/dark handling before
mapping the palette into custom styles and Naive UI.

See the [official framework docs index](docs/frameworks.md) for version-aware
references and repo-specific caveats. Skills provide guidance without adding
optional runtime or testing dependencies.

## Commands

- `npm run dev`
  - Starts the local dev Vite server
- `npm run build`
  - Generates a production build for deployment
- `npm run serve`
  - Serves up the static content generated via `npm run build`
- `npm run test`
  - Runs all unit tests in `test/unit` (uses **vitest**)
- `npm run test:watch`
  - Runs all unit tests in `test/unit` with watch mode enabled (uses **vitest**)
- `npm run coverage`
  - Runs all unit tests in `test/unit` with coverage reports (uses **vitest**)
- `npm run test:e2e`
  - Generates and runs Playwright BDD tests from Gherkin feature files
- `npm run test:e2e:headless`
  - Runs the Playwright BDD suite in the same headless default mode
- `npm run lint`
  - Run Biome lint and formatting checks with safe fixes
- `npm run format`
  - Format the repository with Biome
