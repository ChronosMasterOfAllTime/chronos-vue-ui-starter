---
name: observability
description: Add privacy-safe application diagnostics, error reporting, and request correlation. Use for Vue error handlers, production troubleshooting telemetry, source-map handling, or monitoring integration; not for diagnosing a single bug without new instrumentation.
---

# Observe failures without exposing users

## Define what must be observable

Ask which failures or user-visible outcomes need detection, who receives reports,
which environments collect data, and whether an existing monitoring service is
approved. Establish data retention, access, sampling, and applicable consent
requirements with the project owner. Do not enable analytics or a hosted SDK
merely because monitoring was mentioned.

Read [app setup](../../../src/main.ts),
[Vite build settings](../../../vite.config.ts), and the affected async boundaries.
No telemetry provider is installed by this skill.

## Integrate narrowly

1. Reuse the selected provider's established Vue/browser integration. Check
   experimental Vue/Vapor compatibility before assuming conventional hooks work.
2. Choose appropriate component-level recovery and global reporting boundaries,
   such as Vue error capture/application handlers, without swallowing failures or
   reporting one error repeatedly through multiple handlers.
3. Separate expected validation/cancellation from unexpected failures. Preserve
   useful UI feedback and a retry/recovery path; reporting is not recovery.
4. Capture an allowlist of useful context: environment, release, safe route pattern,
   operation name, and a backend-approved correlation identifier.
   Do not capture tokens, cookies, headers, raw form values, request/response bodies,
   or full URLs/query strings by default.
5. Redact before data leaves the browser. Review automatic breadcrumbs, replay,
   identity enrichment, and console/network instrumentation as well as manual logs.
6. Bound reporting volume and handle reporter failures without recursion. Keep
   diagnostics distinguishable from audit records and product analytics.
7. Coordinate backend correlation and CORS; do not invent unsupported headers or
   propagate credentials to third-party collectors.
8. If useful source maps require uploads, use an approved private release pipeline
   with server-side credentials. Vite currently disables production source maps;
   do not publish them or enable uploads implicitly.

## Verify

Use synthetic errors and a local mock/test collector to inspect the exact payload.
Verify redaction, deduplication, sampling if configured, release association,
collector failure, and visible application recovery. Do not intentionally trigger
errors against production accounts or send real user data as a test.

Run focused tests, type validation, and build for implementation changes. Document
what is captured, what is excluded, where it goes, and any unverified provider
behavior. Use [debugging](../debugging/SKILL.md) to investigate a specific incident.

References: [Vue hooks and observability](../../../docs/frameworks.md#debugging-and-observability),
[security/privacy](../security-privacy/SKILL.md).
