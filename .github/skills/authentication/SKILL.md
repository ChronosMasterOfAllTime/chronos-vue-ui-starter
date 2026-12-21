---
name: authentication
description: Integrate an existing identity provider and permission-aware Vue UI. Use for sign-in, session expiry, protected routes, logout, roles, tenants, or authentication configuration.
---

# Authentication and permission-aware UI

## Establish the server contract

Ask which identity provider/backend exists, which supported SDK or established
library to use, which origins/callback URLs deploy, and whether sessions use
cookies, tokens, or a backend-for-frontend. Identify roles, tenant boundaries,
expiry/refresh behavior, and public versus protected resources.
Do not invent an authentication backend or custom authentication protocol.

The starter's account/profile UI is demo preferences, not authenticated identity.
Do not treat values in [the preferences store](../../../src/store/preferences.ts)
as trusted identity or authorization.

## Integrate

1. Use the provider's documented browser integration and supported flow.
   Keep client secrets, private API keys, and server credentials out of the bundle
   and all `VITE_*` variables.
2. Agree on session storage with the backend. Do not persist bearer credentials
   in localStorage by default. For cookies, coordinate appropriate cookie
   attributes, credentialed requests, CORS, and CSRF protection.
3. Separate unknown/loading, authenticated, unauthenticated, and error states
   so initial session restoration does not flash protected UI.
4. Guards and hidden controls improve UX only; every protected server operation
   must enforce authorization. Account and tenant identifiers from the browser
   are untrusted.
5. Handle expiry, denied access, and logout deliberately. Bound refresh attempts
   and coordinate concurrent requests; never create refresh/redirect loops.
6. Validate post-login return destinations. On logout/account change, clear
   scoped stores and caches and cancel outstanding user-specific requests.
7. Do not log tokens or sensitive identity payloads. Use sanitized errors.

## Verify

Test session restoration, protected direct links, denied access, expiry recovery,
logout cleanup, and account/tenant transitions that the change introduces.
Use deterministic mocked session boundaries for most tests and a dedicated
provider test setup for real integration checks, never production credentials.
Run focused tests and `npm run validate:types`.

Document public configuration names and backend responsibilities. Explicitly
identify anything not verified against the actual identity provider.

References: [authentication guidance](../../../docs/frameworks.md#authentication-and-deployment),
[API integration](../api-integration/SKILL.md).
