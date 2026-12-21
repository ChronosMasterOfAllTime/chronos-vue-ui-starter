---
name: api-contracts
description: Generate or maintain API types from OpenAPI or GraphQL schemas and detect contract drift. Use for code generation, schema ownership, generated client types, runtime boundary validation, and schema-driven fixtures rather than HTTP transport selection.
---

# Keep API contracts executable

## Establish the source of truth

Ask whether the backend exposes OpenAPI, GraphQL SDL/introspection, or an existing
shared contract. Identify schema ownership, version, approved retrieval mechanism,
and breaking-change policy. Reuse an existing generation pipeline if present.
Do not introspect a production service or upload a private schema to a hosted tool
without authorization. Prefer an approved local/versioned schema for reproducibility.

If there is no machine-readable contract, agree on a small typed boundary and
runtime checks; do not invent a schema and present it as backend-authoritative.

## Generate deliberately

1. Decide whether only types, operation-specific GraphQL types, or a generated
   client is needed. Keep this independent of Fetch/Axios selection.
2. Evaluate tools such as openapi-typescript or GraphQL Code Generator only if
   needed; they are optional and not installed by this starter. Check supported
   schema versions and existing dependency/runtime constraints before adding one.
3. Keep generator configuration and scripts reproducible through npm. Decide
   whether generated output is committed or produced before checks; ensure a
   clean checkout can type-check without undocumented manual generation.
4. Never edit generated output by hand. Put domain adaptations in a small
   handwritten boundary and define enum/nullability/optional-field behavior.
5. Explicitly map custom scalars, date-only versus timestamp fields, numeric
   precision, and identifier types. Generated TypeScript does not turn a string
   into a valid date, URL, or domain object.
6. Validate required external data at runtime with existing guards or an agreed
   schema tool. Do not claim code generation alone validates server responses.
7. Keep schema-derived fixtures representative of actual operations, including
   errors and pagination. Avoid embedding sensitive example data.

## Verify the contract

Regenerate from a clean starting point and confirm repeatability. Run
`npm run validate:types`, relevant boundary tests, and the build after integrating.
Check actual request/response serialization, nullable/unknown values, and the
specific schema change; a passing compile is not interoperability evidence.

If adding CI drift checks, define how schemas are obtained and compared without
live production credentials. Report incompatible changes instead of silently
regenerating away the evidence. Treat contract-drift/breaking-change tooling as
an explicit additional choice, not a feature every generator necessarily supplies.

References: [contract tools](../../../docs/frameworks.md#networking-and-contracts),
[transport integration](../api-integration/SKILL.md), and [dates](../date-time/SKILL.md).
