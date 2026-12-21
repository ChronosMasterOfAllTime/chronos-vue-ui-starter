---
name: data-heavy-ui
description: Build tables and large collection workflows with sorting, filtering, pagination, bulk actions, and exports. Use when data ownership, selection semantics, URL state, or large-list behavior matters more than a generic form or page.
---

# Build data-heavy interfaces

## Establish ownership and semantics

Inspect [the projects example](../../../src/views/Projects.vue), existing API
boundaries, and [the router](../../../src/router/index.ts).
The projects example filters in-memory demo data; do not assume production
pagination or persistence already exists.

Ask about expected data volume, client versus server filtering/sorting/pagination,
cursor versus page contracts, stable row identifiers, access rules, and export scope.
Clarify whether "select all" means the current page or every matching record.

## Implement the collection

1. Reuse existing native/Naive UI patterns; add a grid/virtualization library only
   if measured requirements justify it. Register globally used components through
   the existing vendor plugin when needed.
2. Use stable IDs for keys and selection. Define sort order, null handling,
   locale-sensitive comparison, filter normalization, and page reset behavior.
3. Keep the agreed shareable state in route query parameters and preserve
   back/forward behavior. Validate URL input rather than passing it blindly to APIs.
4. Debounce only appropriate interactions; cancel or ignore stale requests.
   Do not mix server pagination with filtering only the current page unless
   that limited behavior is explicitly required and labeled.
5. Distinguish initial loading, background refresh, no records, no matches,
   unavailable data, and a failed page. Preserve useful context on recovery.
6. Define selection across page/filter changes and refreshes. Bulk writes need
   authorization per item on the server, duplicate-action handling, and clear
   partial-success/retry semantics rather than one misleading success toast.
7. Confirm whether an export contains visible rows or the full filtered dataset.
   Preserve privacy, define formatting, and handle untrusted spreadsheet-bound
   values safely. Use backend export jobs for volumes that require them.
8. Preserve table semantics, accessible headers/sort state, selection labels,
   keyboard operation, narrow layouts, and focus after row updates.

## Verify

Apply the [feature lifecycle checklist](../../../docs/agent-skills.md#feature-lifecycle-checklist).
Test combined filters/sort/page state, stale responses, invalid URL input, and
selection/bulk-action edge cases introduced by the feature.
Include a browser journey for deep-link/back navigation and the main action.
Measure representative large datasets before claiming performance improvement.

Run targeted tests, type validation, and build after application changes.

References: [tables and collections](../../../docs/frameworks.md#data-files-and-realtime),
[state](../routing-state/SKILL.md), and [performance](../performance/SKILL.md).
