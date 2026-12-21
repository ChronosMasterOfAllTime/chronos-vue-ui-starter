---
name: api-integration
description: Integrate REST or GraphQL APIs using Fetch or Axios. Use for backend connections, HTTP client selection, request lifecycle handling, pagination, cancellation, and network mocks.
---

# Integrate a backend

## Decide before coding

Ask what backend exists (REST, GraphQL, mixed, or none), where its contract lives,
and how authentication, pagination, validation errors, and deployment origins work.
Inspect existing clients before adding another. For no backend, agree on clearly
labeled fixtures or a mock boundary, not a pretend production API.

| Choice | Use when |
| --- | --- |
| Native Fetch | Simple requests, minimal dependencies, explicit lifecycle control. |
| Axios | Shared instances, interceptors, or its configuration model simplify requirements. |
| Dedicated GraphQL client | Cache normalization, subscriptions, or client policies justify it. |

GraphQL is not an HTTP-client choice. Plain GraphQL requests can use Fetch or Axios.
Axios and GraphQL clients are optional and are not installed by this skill.
Confirm compatibility before adding packages.

## Implement a typed boundary

1. Put shared transport/domain calls in an appropriate existing module; keep
   endpoint details out of templates. Avoid building a generic client framework.
2. Treat external JSON as untrusted. Validate required runtime shape using
   existing guards or an agreed schema tool; a TypeScript cast is not validation.
3. For Fetch, check `response.ok`; handle no-content and non-JSON responses
   according to the contract. For GraphQL, inspect `errors` even on HTTP 200 and
   define how partial `data` is presented.
4. Distinguish cancellation, network failure, authentication failure, and domain
   validation errors. Surface actionable UI feedback without leaking sensitive data.
5. Use AbortController where supported; cancel obsolete requests on input changes
   or unmount and prevent late responses from overwriting newer results.
6. Bound retries and honor server guidance. Retry writes only with an explicit
   idempotency contract; never blindly replay mutations in an interceptor.
7. Define pagination/filter serialization, cache invalidation after writes,
   duplicate-submit handling, and optimistic rollback if used.

Apply the [shared lifecycle checklist](../../../docs/agent-skills.md#feature-lifecycle-checklist).
A cancelled/timed-out write may already have committed; reconcile an unknown
outcome with the server before retrying instead of assuming abort rolled it back.

## Configuration and verification

- `VITE_*` values are public build-time configuration, never secrets. Browser
  credentials and CORS must match the server contract; a dev proxy is not a
  production CORS fix. Coordinate cookie/CSRF requirements with the backend.
- Mock the network boundary in unit tests and use Playwright route interception
  for deterministic browser tests. Do not require live credentials in CI.
- Cover success, malformed/error responses, cancellation/stale-response behavior,
  and only the pagination or retry cases introduced by the change.
- Run relevant tests and `npm run validate:types`; document environment keys
  without real values.

References: [Fetch, Axios, GraphQL, and mocking](../../../docs/frameworks.md#networking-and-contracts).
