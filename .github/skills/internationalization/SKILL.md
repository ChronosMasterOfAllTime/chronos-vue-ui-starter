---
name: internationalization
description: Add or extend Vue internationalization with locale messages, pluralization, RTL layouts, locale-aware formatting, and language-switch tests. Use for i18n, localization, translations, or pseudo-localization.
---

# Internationalize the application

## Decide the locale contract

Ask which locales are supported, default/fallback locale, who supplies/reviews
translations, whether RTL is required, and whether URLs encode language.
Agree on precedence between URL, saved preference, account settings, and browser
preference. Treat browser language as a hint, not an unconditional override.

Inspect existing locale infrastructure before introducing one. Vue I18n is a
candidate, not an installed dependency. Verify its compatibility with this repo's
experimental Vue/Vapor runtime before adding it. If chosen, prefer Composition API
and install through the existing app setup.

## Implement messages and formatting

1. Keep stable, meaningful message keys with a typed source-locale schema and
   an agreed organization. Cover navigation, forms, validation, empty/error states,
   document titles, accessible names, and status announcements, not only headings.
2. Translate complete messages with named interpolation and locale-appropriate
   plural rules. Do not concatenate translated fragments or assume plural means
   only singular versus plural. Add translator context for ambiguous messages.
3. Keep translations text-only by default. Use safe component interpolation for
   links/emphasis; do not render untrusted translation HTML with `v-html`.
4. Use `Intl` or the chosen library's locale-aware number/date/currency APIs.
   Language, currency, and time zone are independent settings; never infer one
   from another. Preserve machine values separately from formatted strings.
5. Set document `lang` and `dir`. Support logical spacing, mixed-direction text,
   long labels, and flexible layouts. Do not mirror every icon indiscriminately.
6. Lazy-load locales where justified. Load messages before switching locale,
   handle failure explicitly, and avoid races during rapid language changes.
7. Define missing-key behavior: useful fallback in production, visible diagnostics
   during development, and checks for accidentally missing required translations.
   Do not present machine-generated translations as reviewed copy.

## Verify

- Test fallback, missing keys, interpolation, and plural categories relevant to
  supported locales. Check required message shape/key parity deliberately;
  document any intentional fallback omissions.
- Add a browser journey that switches language, checks document language/direction,
  and verifies the agreed reload/deep-link persistence.
- Use pseudo-localization or long test strings to expose hardcoded text and clipping.
  Test RTL if supported and keep user data untouched.
- Keep locale expectations explicit in tests; do not rely on the CI machine's locale.
- Run targeted tests, type validation, and build after integration.

References: [Vue I18n, Intl, and W3C guidance](../../../docs/frameworks.md#internationalization-and-time),
[date and time modeling](../date-time/SKILL.md).
