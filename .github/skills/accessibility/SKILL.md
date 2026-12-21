---
name: accessibility
description: Build and verify accessible Vue interfaces with semantic HTML, keyboard and focus behavior, and optional axe-core Playwright checks. Use for a11y requirements, WCAG checks, dialogs, navigation, forms, or accessibility regressions.
---

# Accessible user journeys

## Agree on scope

Propose WCAG 2.2 AA as the target and confirm project requirements.
Inspect the changed journey, not only isolated components. Reusing an accessible
UI library does not guarantee accessible composition.
`@axe-core/playwright` is optional and is not currently installed; add it only
when implementing agreed automated checks, not just for documenting them.

## Implement accessible behavior

- Prefer native headings, landmarks, links, buttons, labels, lists, and tables.
  Do not recreate controls with clickable `div` elements and ARIA.
- Maintain logical tab order and visible, unobscured focus. Avoid positive
  `tabindex`. Confirm menus/dialogs support their expected keyboard interaction.
- Manage initial/return focus for dialogs and deliberate focus or announcements
  after client-side navigation. Do not strand focus in hidden or removed content.
- Give icon-only buttons meaningful names. Mark decorative icons appropriately.
  Associate form instructions/errors and announce async outcomes without flooding
  live regions. Do not encode meaning in color alone.
- Check text/non-text contrast, zoom/reflow, touch target size, reduced motion,
  long translations, document language, and RTL behavior where supported.
- Preserve access to errors, pending states, empty states, and mobile navigation.

## Automated and manual verification

If axe integration is requested, add its dev dependency through npm and reuse
the existing Playwright BDD runner. A step can use:

```ts
import AxeBuilder from '@axe-core/playwright'
import { expect } from '@playwright/test'

const results = await new AxeBuilder({ page })
  .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
  .analyze()
expect(results.violations).toEqual([])
```

Here `page` is the current Playwright fixture; this is a recipe, not an installed
test. Run scans after rendering and again with meaningful menus, dialogs, and
validation states open. Avoid blanket exclusions or disabling rules to pass.
Any exception needs a specific rationale and follow-up.

Also complete the journey with keyboard only, inspect focus, test zoom/reflow,
and perform an appropriate screen-reader check when available. Run light/dark
and narrow-layout checks. Report exactly what was checked; no axe violations
does not establish WCAG conformance or accessibility certification.

References: [WCAG, WAI, and axe](../../../docs/frameworks.md#accessibility).
