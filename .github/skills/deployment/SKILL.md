---
name: deployment
description: Configure Vite app deployment and CI verification. Use for static hosting, SPA rewrites, MPA decisions, environment variables, base paths, release builds, and deployment smoke tests.
---

# Deploy the application

## Confirm the target

Ask about the hosting platform, domain/subpath, SPA versus MPA, backend origins,
environment promotion strategy, and required browser support.
Read [package scripts](../../../package.json),
[Vite configuration](../../../vite.config.ts),
[the router](../../../src/router/index.ts), and
[CI](../../workflows/validate.yml).
Do not configure an unchosen provider or assume the Vite server is a production host.

## Configure deliberately

1. Build with `npm run build`; publish `dist/` for the current static SPA.
   `npm run serve` is a local preview, not production infrastructure.
2. Configure SPA history fallback for app routes while excluding assets and API
   routes. Verify unknown routes deliberately, not an indiscriminate HTML 200.
   For MPA, define actual HTML entries and routing before changing host rewrites.
3. Keep Vite asset base and router history base aligned for subpath hosting.
   Test direct deep links, not only navigation from `/`.
4. Document required environment variable names with safe examples.
   `VITE_*` values are public and normally substituted at build time; a container
   environment change does not automatically reconfigure an existing bundle.
5. Keep secrets server-side. Configure production API origins/CORS and provider
   callbacks separately; a Vite dev proxy does not deploy with static assets.
6. Agree on caching: immutable fingerprinted assets versus updateable HTML.
   Coordinate rollout/rollback so old clients can still load referenced assets.
7. Preserve the existing CI platform/runtime checks unless a requirement changes
   them. Do not add deployment credentials or publish without authorization.

## Verify the release

Run relevant tests, `npm run validate:types`, and `npm run build`.
Preview the output and smoke-test the entry page, refreshed deep route,
asset paths, backend calls, auth callbacks if applicable, and fallback behavior.
Check that no secrets or unintended source maps are published.
Document host-side steps that cannot be verified locally.

Do not commit `dist/`, browser reports, or generated BDD files.
Stop local preview processes used only for validation; never stop unrelated servers.

References: [Vite deployment and GitHub Actions](../../../docs/frameworks.md#authentication-and-deployment).
