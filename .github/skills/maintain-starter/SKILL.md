---
name: maintain-starter
description: Maintain this Vue starter's dependencies, conventions, and agent documentation. Use for framework upgrades, compatibility checks, outdated instructions, or keeping setup and validation workflows accurate.
---

# Maintain the starter

## Establish current evidence

Read [the manifest](../../../package.json), lockfile if present,
[TypeScript configuration](../../../tsconfig.json),
[Vite configuration](../../../vite.config.ts),
[CI](../../workflows/validate.yml), and [contributor notes](../../../CONTRIBUTING.md).
Use executable configuration as the source of truth when prose disagrees.
Inspect the worktree and preserve unrelated user changes.

This starter has experimental Vue/Vapor integrations. Check Vue, compiler,
renderer, content mapper, UI plugins, and testing compatibility together.
An install that ignores peer ranges does not prove upstream support.

## Apply a scoped change

1. Define the upgrade/fix goal and read official migration notes for the installed
   and target versions. Do not run broad upgrades for an unrelated feature.
2. Use npm for dependency/lockfile updates; never hand-edit a lockfile.
   Restore dependencies after a manifest change or a missing-package failure.
3. Keep the Vapor runtime alias, interoperability plugin, TypeScript content mapper,
   and direct-mount testing constraints coherent. Do not replace these implicitly
   with older Vue/Volar/vue-tsc examples.
4. Reuse existing commands rather than adding duplicate runners. Check whether a
   command modifies files: `npm run lint` and `npm run format` both do.
5. Update only directly affected setup docs, agent instructions, skill recipes,
   and official reference links. Keep optional integrations labeled optional.
6. Do not remove unfamiliar tooling or relax type/tests/peer constraints merely
   to suppress a failure; investigate the dependency and report incompatibility.

## Verify

Run focused regression tests first. For cross-cutting framework/tooling changes,
run `npm run validate:types`, `npm test`, `npm run test:e2e`, and `npm run build`;
use coverage when changing coverage-sensitive logic or matching CI.
Inspect the diff after any fixing formatter/linter and do not revert others' work.

For docs-only changes, validate skill metadata and relative links; application
builds are unnecessary unless executable examples/configuration changed.
Never commit generated build, coverage, or browser output.
Report compatibility caveats, actual validation, and migration requirements.

References: [framework docs](../../../docs/frameworks.md),
[Agent Skills specification](https://agentskills.io/specification).
