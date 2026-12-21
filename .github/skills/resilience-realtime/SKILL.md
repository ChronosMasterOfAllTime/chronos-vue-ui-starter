---
name: resilience-realtime
description: Design reconnection, offline behavior, optimistic updates, and conflicting-edit recovery. Use for WebSocket or SSE lifecycle, stale data, interrupted writes, and event resynchronization rather than ordinary one-shot HTTP requests.
---

# Recover from interruptions

## Agree on delivery guarantees

Ask which behavior actually requires realtime/offline support, which backend
protocol exists, how it authenticates, and what ordering, replay, versioning,
and idempotency guarantees it provides. Prefer ordinary HTTP/refetching when it
satisfies the requirement.

Offline detection is only a hint; browser online state does not establish backend
reachability. Do not add a service worker, durable mutation queue, or socket library
just to display a connection banner.

## Implement the lifecycle

1. Define connecting/connected/stale/reconnecting/offline/error states and the
   visible recovery path. Keep existing data labeled appropriately rather than
   implying it is current.
2. Choose SSE for appropriate server-to-client events or WebSocket for required
   bidirectional behavior, following the backend contract. Native EventSource
   authentication/header constraints may affect the choice; never put bearer
   credentials in a URL to bypass them.
3. Avoid duplicate connections/listeners after remounts or account changes.
   Clean up timers, listeners, and connections on disposal/logout.
4. Bound reconnect attempts/rate using an agreed backoff policy; account for native
   reconnection behavior before adding another reconnect loop.
5. Deduplicate events with stable IDs/version information, handle ordering/gaps,
   and resynchronize from an authoritative snapshot after missed events.
   A live connection does not establish exactly-once delivery.
6. For optimistic writes, preserve enough state for reconciliation. Define
   rollback, version conflicts, and server rejection; do not overwrite newer
   edits with an old rollback or blindly apply last-write-wins.
7. A timeout/abort may leave a committed write with an unknown client outcome.
   Reconcile with the server and use its idempotency contract before retrying.
8. Persist offline data only with an explicit schema/version, retention, privacy,
   account isolation, and conflict policy. Show pending/failed work and provide
   recovery controls. Avoid background replay of sensitive/destructive actions.

## Verify

Apply the [feature lifecycle checklist](../../../docs/agent-skills.md#feature-lifecycle-checklist).
Use deterministic clocks and controlled event/network fixtures for disconnect,
reconnect, duplicate/out-of-order events, missed updates, concurrent edits, and
logout while connected. Verify server reconciliation, not merely a green banner.

Use Playwright offline/context controls for supported browser scenarios, without
relying on a real backend outage. Check keyboard-accessible status/retry UI.
Run focused tests, type validation, and build for application changes.

References: [WebSocket, SSE, and connectivity](../../../docs/frameworks.md#data-files-and-realtime),
[HTTP boundaries](../api-integration/SKILL.md).
