---
name: date-time
description: Model and test dates, time zones, scheduling, and recurrence correctly. Use for timestamps, birthdays, calendars, DST transitions, date ranges, Intl formatting, or Temporal/library selection.
---

# Dates, times, and time zones

## Establish meaning before selecting an API

Ask what the value represents, whose zone governs it (viewer, venue, account,
business), and whether future changes to zone rules should change its instant.
Language does not determine time zone, currency, or calendar.
Inspect backend serialization, precision, and scheduling contracts.

| Meaning | Appropriate contract |
| --- | --- |
| Instant, such as an audit event | Unambiguous timestamp with offset/UTC, or epoch with explicit units. |
| Calendar date, such as a birthday | Date-only value with an agreed calendar; no implicit UTC conversion. |
| Wall-clock time, such as opening at 09:00 | Local time plus the relevant date/zone context where needed. |
| Zoned future or recurring event | Local schedule plus IANA zone and explicit recurrence/disambiguation policy. |
| Elapsed duration versus calendar period | Model separately; 24 elapsed hours is not always one local calendar day. |

For future events, explicitly decide whether the fixed instant or local schedule
is authoritative; storing UTC alone cannot preserve every scheduling intention.

## Implement the contract

1. Parse only documented formats. Reject ambiguous input and invalid dates with
   useful feedback. Never depend on implementation-specific `Date.parse` behavior.
2. Do not parse a date-only value with `new Date('YYYY-MM-DD')` and then format it
   locally as though it remained that date. Keep date-only values date-only.
3. Use IANA names such as `America/New_York` for location-based schedules.
   Abbreviations are ambiguous; a fixed offset cannot represent DST rules.
4. For a DST gap (nonexistent local time) or overlap (two instants), ask whether
   to reject, shift, or choose the earlier/later occurrence. Do not silently use
   the runtime's default.
5. Use calendar arithmetic for local days/months and elapsed arithmetic for
   durations. Define month-end, leap-day, business-day, and recurrence behavior
   when applicable; "add 24 hours" does not reliably mean "tomorrow at this time".
6. Define date-range boundaries, preferably documented half-open intervals
   `[start, end)` where suitable. Compute zoned local-day boundaries independently,
   not as start plus a fixed number of milliseconds.
7. Use `Intl.DateTimeFormat` with explicit locale and zone for display. Show the
   zone when it affects interpretation. Never sort or store formatted strings.
8. Use native Temporal only after checking deployment/browser support and types;
   TypeScript declarations do not establish runtime support. Otherwise evaluate
   a maintained polyfill or suitable existing library. Verify actual IANA-zone
   arithmetic support, bundle cost, and compatibility before adding dependencies.

## Verify the nightmare cases

Freeze the clock and configure locale/zone explicitly. Test applicable cases:
UTC versus local midnight, positive/negative offsets, half-/quarter-hour zones,
DST gaps/overlaps, leap days, month ends, range endpoints, and recurrence across
DST. Use real IANA transition dates for reproducible expectations.

For browser journeys, use Playwright timezone/locale context settings and check
the same event in different zones. Scope configuration so unrelated scenarios
remain deterministic. Test persisted serialization as well as display.
Do not claim future timezone rules are immutable; server/runtime zone data matters.

References: [Intl, Temporal, and IANA](../../../docs/frameworks.md#internationalization-and-time).
