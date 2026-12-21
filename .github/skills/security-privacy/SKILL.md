---
name: security-privacy
description: Apply defensive security and data-minimization practices while building frontend features. Use for safe rendering, sensitive browser data, CSP integration, consent-aware telemetry, and privacy boundaries rather than identity-provider setup.
---

# Build with safe data boundaries

## Clarify the feature's data flow

Identify data collected, its purpose, which browser/server/third-party boundaries
it crosses, who can access it, and how long it is retained. Ask about backend
responsibilities and project privacy/consent requirements; do not assert legal
compliance or invent a retention policy.

This is defensive implementation guidance, not a substitute for an authorized
security assessment. Use [authentication](../authentication/SKILL.md) for provider
integration and session-specific behavior.

## Apply safe defaults

1. Keep secrets server-side. `VITE_*` configuration, shipped JavaScript, and browser
   storage are visible to the client. Never embed privileged API keys.
2. Prefer Vue text interpolation and safe DOM APIs. Do not use `v-html` for
   untrusted content. If rich content is required, use an established sanitization
   library with an explicit policy rather than custom escaping rules.
3. Validate external data and destinations against the intended contract.
   Client-side validation improves UX; the server must enforce authorization,
   ownership, accepted inputs, rate limits, and file constraints.
4. Minimize data in URLs, local/session storage, logs, analytics, screenshots,
   and persisted caches. Define clearing on logout/account change. Do not log
   secrets or raw identity/form/network payloads while debugging.
5. Treat remote embeds, scripts, fonts, and trackers as additional dependencies
   with data-flow consequences. Obtain approval before adding them.
6. Coordinate a Content Security Policy with the actual deployment and application
   needs; test required assets and integrations. Do not weaken policy broadly,
   disable browser protections, or confuse CORS with authorization.
7. Keep nonessential tracking disabled until the agreed consent rules allow it.
   Test refusal and withdrawal as well as acceptance when consent is required.
8. Use established, maintained libraries/protocols rather than designing custom
   authentication, sanitization, or cryptographic mechanisms.

## Verify and document boundaries

Add focused tests for the changed safe-rendering/data-minimization behavior and
check the built bundle, network payloads, and browser persistence with synthetic
data. Verify required functionality still works under the deployed policy.
Do not send private code, schemas, credentials, or user data to third-party services.

Document browser controls, required server enforcement, residual limitations,
and checks actually performed. A passing test/build is not a security or privacy
certification.

References: [defensive implementation guidance](../../../docs/frameworks.md#security-and-privacy),
[telemetry](../observability/SKILL.md), and [file boundaries](../file-handling/SKILL.md).
