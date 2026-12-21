---
name: ui-forms
description: Build responsive themed Vue UI and accessible forms. Use for Naive UI components, Tailwind or Sass styling, validation, dialogs, icons, and form submission behavior.
---

# Build UI and forms

## Reuse the design system

Inspect the nearest page, [the app shell](../../../src/App.vue),
[theme overrides](../../../src/lib/theme.ts), and
[global component registration](../../../src/components/global/vendor/naive.ts).
Use existing Naive UI components rather than introducing a second UI kit.
Register globally used components through the vendor plugin; register icons in
[the typed icon registry](../../../src/components/global/vendor/icons.ts).

Use the current Tailwind Vite/CSS setup and Sass conventions; do not introduce
older Tailwind configuration from unrelated examples. Reuse surface/text/border
variables and verify light, dark, and system themes.
For a supplied palette or theme override, use the [branding skill](../branding/SKILL.md)
to map colors consistently into both custom styles and Naive UI.

## Define form behavior

Ask which fields are required, accepted formats and limits, what the server
validates, and what happens to edits on cancel, failure, success, and navigation.
Choose an additional validation library only when requirements justify one.
Use the [shared lifecycle checklist](../../../docs/agent-skills.md#feature-lifecycle-checklist)
to distinguish closing the form from cancelling server work and to define
duplicate-attempt behavior.

1. Use real forms, associated labels, appropriate input types and autocomplete.
   Give non-submit buttons `type="button"`.
2. Keep draft state separate from persisted/shared values until save when that
   matches the workflow. Do not discard user input on failed submission.
3. Validate at appropriate interaction points. Associate field errors with inputs,
   set `aria-invalid`, and provide a reachable error summary for long forms.
4. Map server errors to fields or a form-level message. Disable duplicate
   submission while pending and announce status without moving focus needlessly.
5. Use semantic buttons/links; give icon-only controls accessible names.
   Dialogs need initial focus, focus containment, Escape behavior, and focus return.
6. Support narrow layouts, zoom, long translations, and reduced motion.
   If RTL is required, use logical spacing/alignment rather than fixed left/right.
7. Keep machine values separate from localized input/display. Apply the i18n and
   date-time skills to locale-sensitive validation and date fields.

## Verify

Use focused tests for validation, failed-save recovery, and duplicate submission.
Exercise keyboard-only form completion, visible focus, theme contrast, and a
narrow viewport in the browser. Add Gherkin coverage for the key submission flow,
not every CSS detail.

References: [UI frameworks](../../../docs/frameworks.md#ui-and-styling),
[accessibility](../accessibility/SKILL.md),
[internationalization](../internationalization/SKILL.md).
