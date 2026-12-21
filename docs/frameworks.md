# Official framework and platform references

Use this index after inspecting [the manifest](../package.json), local
configuration, and the nearest working example. Links point to official projects;
their current documentation may describe a different version than this starter.
Check the installed major/version and migration notes before applying an example.
These links are references, not an instruction to install every tool.

## Application core

| Technology | Official documentation | Local guidance |
| --- | --- | --- |
| Vue | [Guide](https://vuejs.org/guide/introduction.html), [script setup](https://vuejs.org/api/sfc-script-setup.html), [TypeScript](https://vuejs.org/guide/typescript/overview.html) | Use typed SFCs and existing component patterns. |
| Vue experimental tooling | [Vue core](https://github.com/vuejs/core), [Vue language tools](https://github.com/vuejs/language-tools) | Check release notes and installed packages for Vapor/content-mapper behavior; stable docs do not establish experimental compatibility. |
| TypeScript | [Handbook](https://www.typescriptlang.org/docs/), [TSConfig](https://www.typescriptlang.org/tsconfig/) | `npm run validate:types` uses the Vue content mapper; do not replace it with an older tutorial's command. |
| Vite | [Guide](https://vite.dev/guide/), [configuration](https://vite.dev/config/), [environment variables](https://vite.dev/guide/env-and-mode.html) | Inspect `vite.config.ts`; `VITE_*` values are public. |
| Vue Router | [Guide](https://router.vuejs.org/), [history modes](https://router.vuejs.org/guide/essentials/history-mode.html) | Keep route pages lazy-loaded and coordinate deployment fallback/base paths. |
| Pinia | [Guide](https://pinia.vuejs.org/), [testing](https://pinia.vuejs.org/cookbook/testing.html) | Existing stores and helper distinguish real from stubbed actions. |
| Nuxt (optional) | [Documentation](https://nuxt.com/docs) | Consider only after an explicit SSR/SSG architecture decision; not installed. |

## UI and styling

| Technology | Official documentation | Local guidance |
| --- | --- | --- |
| Naive UI | [Documentation](https://www.naiveui.com/) | Register globally used components through the existing vendor plugin; reuse theme overrides. |
| Tailwind CSS | [Documentation](https://tailwindcss.com/docs), [Vite integration](https://tailwindcss.com/docs/installation/using-vite) | Follow the installed CSS-first/Vite setup, not old config-file recipes. |
| Sass | [Documentation](https://sass-lang.com/documentation/) | Preserve existing indented Sass and module conventions. |
| Headless UI | [Vue documentation](https://headlessui.com/v1/vue) | The installed Vue package uses the v1 line; verify its API before using newer examples. |
| Heroicons | [Official project](https://github.com/tailwindlabs/heroicons) | Available package; prefer the established icon convention for new shared UI. |
| Font Awesome | [Vue integration](https://docs.fontawesome.com/web/use-with/vue/) | Use the typed SVG enum/map, not icon-font classes. |
| Popper | [Official v2 project and README](https://github.com/floating-ui/floating-ui/tree/v2.x) | Reuse existing positioning behavior before adding another overlay system. |
| body-scroll-lock | [Official README](https://github.com/willmcpo/body-scroll-lock) | Pair scroll locking with cleanup and accessible dialog focus behavior. |

## Branding and themes

- [CSS custom properties](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_cascading_variables/Using_CSS_custom_properties):
  token values, inheritance, fallbacks, and scope.
- [Tailwind theme variables](https://tailwindcss.com/docs/theme):
  follow the installed CSS-first setup when branded utility tokens are needed.
- [Naive UI documentation](https://www.naiveui.com/):
  consult Config Provider/theme customization for typed global and component overrides.
- [WCAG text contrast](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)
  and [non-text contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html):
  measure actual foreground/background pairs, not individual palette swatches.

The [branding skill](../.github/skills/branding/SKILL.md) accepts pasted palettes
and maps them into both `appTheme(dark)` and the app's custom CSS.
The existing themes are not driven by one universal accent variable; inspect
hardcoded component/page colors as well as shared tokens.

## Networking and contracts

| Technology | Official documentation | Status and guidance |
| --- | --- | --- |
| Fetch | [MDN guide](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch) | Native option; HTTP failures do not automatically reject the promise. |
| AbortController | [MDN reference](https://developer.mozilla.org/en-US/docs/Web/API/AbortController) | Cancel obsolete work and prevent stale UI updates. |
| Axios | [Documentation](https://axios-http.com/docs/intro) | Optional; choose when its configuration/interceptor model helps. |
| GraphQL | [Learn](https://graphql.org/learn/), [response semantics](https://graphql.org/learn/response/) | Optional backend protocol; inspect `errors` even with HTTP 200. |
| OpenAPI | [Specification](https://spec.openapis.org/oas/latest.html) | Use an existing REST contract for types/fixtures when available. |
| openapi-typescript | [Documentation](https://openapi-ts.dev/) | Optional schema-to-TypeScript generator; generated types do not validate response bodies. |
| GraphQL Code Generator | [Documentation](https://the-guild.dev/graphql/codegen/docs/getting-started) | Optional operation/schema type generation; define custom scalar mappings and a reproducible schema source. |
| MSW | [Documentation](https://mswjs.io/docs/) | Optional when shared network fixtures justify it; Vitest mocks and Playwright routing may suffice. |
| Playwright network mocking | [Network guide](https://playwright.dev/docs/network) | Existing browser runner can intercept requests without another mock library. |

No shared production API client is prescribed by this starter. Ask about backend
contracts and existing client preferences before choosing one.

## Testing and quality

| Technology | Official documentation | Local guidance |
| --- | --- | --- |
| Vitest | [Guide](https://vitest.dev/guide/), [mocking](https://vitest.dev/guide/mocking.html), [coverage](https://vitest.dev/guide/coverage.html) | Use `npm test` or a targeted `npx vitest run ...`. |
| happy-dom | [Official project](https://github.com/capricorn86/happy-dom) | Unit-test DOM environment, not proof of browser layout or accessibility. |
| Vue Test Utils | [Guide](https://test-utils.vuejs.org/) | Do not blindly use its VDOM mount wrapper for Vapor roots; use the local direct-mount helper. |
| Playwright | [Guide](https://playwright.dev/docs/intro), [assertions](https://playwright.dev/docs/test-assertions), [emulation](https://playwright.dev/docs/emulation), [traces](https://playwright.dev/docs/trace-viewer) | Chromium is configured; traces are retained on failure. |
| playwright-bdd | [Documentation](https://vitalets.github.io/playwright-bdd/) | Reuse `createBdd` steps and generate tests before execution. |
| Gherkin | [Language reference](https://cucumber.io/docs/gherkin/reference/) | Describe behavior in `.feature` files; no separate Cucumber runner is needed. |
| Biome | [Documentation](https://biomejs.dev/guides/getting-started/) | `npm run lint` and `npm run format` modify files; review the resulting diff. |

Runtime-specific recipes: [unit testing](../.github/skills/unit-testing/SKILL.md)
and [BDD/E2E](../.github/skills/bdd-e2e-testing/SKILL.md).

## Accessibility

- [WCAG 2.2](https://www.w3.org/TR/WCAG22/): agree on the project's conformance target.
- [WAI tutorials](https://www.w3.org/WAI/tutorials/): practical forms, images, tables,
  and page-structure guidance.
- [ARIA Authoring Practices](https://www.w3.org/WAI/ARIA/apg/): interaction patterns;
  prefer native semantics before custom ARIA widgets.
- [Playwright accessibility testing](https://playwright.dev/docs/accessibility-testing):
  optional `@axe-core/playwright` integration with the existing runner.
- [axe-core](https://github.com/dequelabs/axe-core): automated checks and limitations.

Automation does not replace keyboard, focus, zoom, contrast, or screen-reader
verification. See the [accessibility skill](../.github/skills/accessibility/SKILL.md).

## Internationalization and time

| Technology | Official documentation | Guidance |
| --- | --- | --- |
| Vue I18n | [Guide](https://vue-i18n.intlify.dev/guide/introduction), [Composition API](https://vue-i18n.intlify.dev/guide/advanced/composition.html), [TypeScript](https://vue-i18n.intlify.dev/guide/advanced/typescript.html) | Optional; verify experimental Vue compatibility, typed keys, fallback behavior, and lazy loading. |
| Intl | [MDN reference](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl) | Locale-aware display; locale does not determine currency or time zone. |
| W3C internationalization | [Getting started](https://www.w3.org/International/getting-started/) | Language tags, directionality, and international text/layout guidance. |
| Temporal | [Proposal documentation](https://tc39.es/proposal-temporal/docs/), [MDN reference](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal) | Verify target runtime support; types alone do not supply implementations. |
| Temporal polyfill | [Official project](https://github.com/js-temporal/temporal-polyfill) | Optional fallback; evaluate API compatibility and bundle cost. |
| IANA time-zone database | [Official database](https://www.iana.org/time-zones) | Zone rules change; runtime/server zone-data versions matter. |

Recipes: [internationalization](../.github/skills/internationalization/SKILL.md)
and [dates/time zones](../.github/skills/date-time/SKILL.md).
Neither Vue I18n nor a Temporal polyfill is installed by these docs.

## Authentication and deployment

- [OWASP authentication guidance](https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html)
  and [session management](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html):
  defensive integration guidance; use the selected identity provider's official SDK docs.
- [Vite static deployment](https://vite.dev/guide/static-deploy.html):
  output hosting and preview behavior.
- [Vite backend integration](https://vite.dev/guide/backend-integration.html):
  relevant only when a server-rendered/backend-owned setup is chosen.
- [GitHub Actions](https://docs.github.com/en/actions):
  check the existing workflow before adding parallel CI infrastructure.
- [Node.js](https://nodejs.org/en/learn/getting-started/introduction-to-nodejs)
  and [npm CLI](https://docs.npmjs.com/cli/):
  use the project/CI runtime and package-manager conventions.

No authentication provider or deployment platform is preselected.

## Debugging and observability

- [Vue Devtools](https://devtools.vuejs.org/): inspect supported component/state
  behavior; verify compatibility with the actual experimental runtime.
- [Vue application API](https://vuejs.org/api/application.html) and
  [lifecycle hooks](https://vuejs.org/api/composition-api-lifecycle.html):
  error handlers, error capture, and cleanup boundaries.
- [Chrome DevTools JavaScript debugging](https://developer.chrome.com/docs/devtools/javascript/):
  breakpoints and source-level investigation before speculative fixes.
- [OpenTelemetry browser guidance](https://opentelemetry.io/docs/languages/js/getting-started/browser/):
  optional instrumentation; check supported browser SDK features and approve
  collection/exports before integration.
- [Vite build options](https://vite.dev/config/build-options.html):
  production source-map settings require a deliberate publication/upload policy.

No error-reporting/telemetry provider is preselected. Use synthetic data and verify
the exact outgoing payload before enabling collection.
See [debugging](../.github/skills/debugging/SKILL.md) and
[observability](../.github/skills/observability/SKILL.md).

## Security and privacy

- [OWASP safe-rendering guidance](https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html):
  defensive output handling and established sanitization where needed.
- [Content Security Policy](https://developer.mozilla.org/en-US/docs/Web/HTTP/CSP):
  deployment/browser policy integration, not a substitute for safe rendering.
- [OWASP logging guidance](https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html):
  useful diagnostics with sensitive data excluded.

Use the [security/privacy skill](../.github/skills/security-privacy/SKILL.md) for
defensive feature boundaries. Authentication and telemetry have separate
specialist skills; passing checks does not certify security or legal compliance.

## Data, files, and realtime

- [WAI table guidance](https://www.w3.org/WAI/tutorials/tables/):
  structure and accessible relationships for data-heavy interfaces.
- [FormData](https://developer.mozilla.org/en-US/docs/Web/API/XMLHttpRequest_API/Using_FormData_Objects):
  multipart request construction and browser-managed boundaries.
- [Object URLs](https://developer.mozilla.org/en-US/docs/Web/API/URL/createObjectURL_static):
  local preview/download lifecycles and cleanup.
- [Playwright downloads](https://playwright.dev/docs/downloads):
  verify the actual downloaded file and filename.
- [OWASP file-upload guidance](https://cheatsheetseries.owasp.org/cheatsheets/File_Upload_Cheat_Sheet.html):
  server-side content validation and storage/access boundaries.
- [OWASP spreadsheet-export guidance](https://owasp.org/www-community/attacks/CSV_Injection):
  handle untrusted spreadsheet-bound cell values safely.
- [WebSocket](https://developer.mozilla.org/en-US/docs/Web/API/WebSocket) and
  [EventSource/SSE](https://developer.mozilla.org/en-US/docs/Web/API/EventSource):
  transport lifecycle and browser API constraints.
- [Browser connectivity hints](https://developer.mozilla.org/en-US/docs/Web/API/Navigator/onLine):
  online status is not proof that the backend is reachable.

Recipes: [data-heavy UI](../.github/skills/data-heavy-ui/SKILL.md),
[files](../.github/skills/file-handling/SKILL.md), and
[resilience/realtime](../.github/skills/resilience-realtime/SKILL.md).
No grid, storage, realtime, or offline framework is installed by these references.

## Performance

- [Vue performance](https://vuejs.org/guide/best-practices/performance.html):
  loading and update-performance guidance.
- [Core Web Vitals](https://web.dev/articles/vitals): distinguish lab observations
  from real-user metrics and define a measurable target.
- [Chrome DevTools performance](https://developer.chrome.com/docs/devtools/performance/):
  profile representative journeys before optimizing.

## Supporting build tools

These dependencies may appear in the manifest; their presence is not a reason to
add a second build pipeline to this Vite application.

- [Babel](https://babeljs.io/docs/): consult only for affected transforms/tooling.
- [webpack](https://webpack.js.org/concepts/): do not assume it is the active app bundler.
- [esbuild](https://esbuild.github.io/): build/minification options where configured.
- [Stylelint](https://stylelint.io/user-guide/get-started/): distinguish installed
  tooling from scripts actually used by this repo; do not invent a lint command.
- [concurrently](https://github.com/open-cli-tools/concurrently): use only when
  existing scripts need coordinated processes.

## Agent skill format

- [Agent Skills specification](https://agentskills.io/specification)
- [GitHub Copilot agent skills](https://docs.github.com/en/copilot/concepts/customizations/agent-skills)

Keep links curated and version-aware; summarize repo-specific differences instead
of copying vendor documentation into the repository.
