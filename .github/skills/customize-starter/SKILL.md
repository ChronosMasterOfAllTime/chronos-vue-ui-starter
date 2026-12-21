---
name: customize-starter
description: Turn the starter's demo workspace into a named application by replacing agreed examples, copy, metadata, assets, and routes. Use for removing starter/demo content; use branding for pasted palettes and maintain-starter for framework/toolchain upgrades.
---

# Make the starter the user's application

## Agree on what to keep

Ask for the app name/purpose, first real routes, desired shell/account/theme
behavior, supplied assets/copy, and which examples should remain.
Clarify whether profile/projects are local demos or connected to an actual backend.
Do not turn this task into a framework upgrade or full architectural rewrite.

Inspect [the entry HTML](../../../index.html),
[the app shell](../../../src/App.vue),
[routes](../../../src/router/index.ts),
[preferences](../../../src/store/preferences.ts),
[the assistant demo](../../../src/components/AssistantDemo.vue), and affected tests.
The existing profile/account UI is not authentication; the assistant example is
not a live AI integration. Avoid presenting either as production functionality.

## Replace only agreed surfaces

1. Update app-facing titles, navigation labels, accessible names, sample account/
   workspace defaults, and visible demo copy consistently. Keep stable selectors
   where their meaning still applies.
2. Update favicon/metadata and logos only with approved assets. Respect asset/font
   licenses and avoid inventing customer names, legal notices, or privacy claims.
   Use [branding](../branding/SKILL.md) for color-theme input and role mapping.
3. Remove approved example routes/components with their now-unused imports,
   links, and dedicated tests; update shared test steps only when affected.
   Do not delete generic helpers or unrelated assets based solely on a name match.
4. Preserve intended navigation, responsive behavior, accessibility, and
   Light/System/Dark preferences. Do not remove useful shell behavior accidentally.
5. Changing stored preference defaults does not overwrite existing saved values.
   Ask whether existing users require a migration; never clear all localStorage
   just to make a renamed default appear.
6. Replace demo persistence with a real contract only if requested. Otherwise
   label remaining in-memory/local behavior and its limitations explicitly.
7. Update app-specific setup/readme content without rewriting project licenses,
   contributor attribution, repository ownership, or CI badges as an incidental rename.

## Verify

Search the affected app surfaces for leftover starter names, sample identities,
dead links, and demo-only claims. Review matches rather than blindly replacing
every occurrence, including documentation/history/attribution.

Test a fresh browser context and existing saved preferences. Exercise each
remaining route by direct navigation and through the shell, check the page title,
favicon/assets, narrow layout, and keyboard navigation. Update relevant Gherkin
scenarios and unit tests; run type validation and build.

Apply the [feature lifecycle checklist](../../../docs/agent-skills.md#feature-lifecycle-checklist)
to any new app behavior. Report retained demos and incomplete backend integrations.

References: [core frameworks](../../../docs/frameworks.md#application-core),
[brand themes](../../../docs/frameworks.md#branding-and-themes),
and [feature development](../build-feature/SKILL.md).
