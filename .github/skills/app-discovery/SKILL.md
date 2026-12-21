---
name: app-discovery
description: Scope an app built from this Vue starter. Use for onboarding, starting a project, choosing SPA versus MPA or SSR, identifying a backend, or deciding which integrations are needed.
---

# Discover the application

## Establish the baseline

Read [the project guide](../../copilot-instructions.md),
[package scripts](../../../package.json), and [contributor notes](../../../CONTRIBUTING.md).
This repository is a Vue + Vite SPA, not an SSR framework or a backend.
Inspect existing implementation before proposing replacements.

## Ask progressively

Ask only unanswered questions needed for the next decision; do not make users
complete a giant questionnaire before making progress.

1. What is the first useful user journey, who uses it, and what defines success?
2. Is the application public, authenticated, multi-tenant, or role-dependent?
3. Is there a backend: none, REST, GraphQL, mixed, or a backend-for-frontend?
   Request public contract documentation or sanitized examples, never secrets.
4. Does the app need SPA navigation, independent HTML entry points (MPA),
   server rendering, or static generation? What requires SEO or server-only code?
5. Where will it deploy, under which base path, and on which supported browsers?
6. Which languages, RTL layouts, accessibility requirements, and time zones matter?
   What is the source of truth for event times and recurring schedules?
7. Are there existing choices for HTTP client, identity provider, design system,
   analytics, uploads, realtime updates, or offline behavior?
8. Do you have brand colors or theme tokens to paste? Use the
   [branding skill](../branding/SKILL.md) to clarify roles and light/dark palettes
   before changing colors; logos/fonts are separate optional requirements.

## Recommend the smallest fit

- Keep the SPA unless requirements justify changing it. MPA is not SSR; SSR
  requires a separate architecture decision, potentially a framework such as Nuxt.
- Prefer native Fetch for simple HTTP needs; choose Axios when its shared
  configuration/interceptors materially help. GraphQL client selection is separate.
- With no backend, explicitly label demo data and its persistence limits.
  Do not invent server functionality or ship credentials in browser code.
- Reuse installed UI, routing, state, and testing tools. Add dependencies only
  for agreed requirements, checking compatibility with this repo's experimental Vue.
- Include loading, empty, error, keyboard, mobile, localization, and time semantics
  in acceptance criteria rather than treating them as later polish.

## Handoff and verification

Summarize decisions, unresolved questions, the first vertical slice, optional
dependencies, and observable acceptance criteria. Confirm consequential choices
before implementation. Do not write a planning file unless requested.

Choose the relevant implementation skills from the
[skill catalog](../../../docs/agent-skills.md).
Use the [official docs index](../../../docs/frameworks.md) for framework references.
