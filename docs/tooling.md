# Tooling decisions

## What runs when

| Trigger | Checks | Reason |
| --- | --- | --- |
| Commit | Oxfmt, type-aware Oxlint on staged TypeScript, commitlint | Keep feedback local to the change. Husky can be bypassed, so treat it as developer feedback. |
| Pull request or push to main | Frozen install and `pnpm check` | Knip and the compiler need the entire workspace to catch changes across package boundaries. |
| Manual Check workflow or `pnpm mutation` | Stryker with Vitest | Mutation cost grows with the number of changes Stryker can make to the source. Review survivors before setting a project-specific threshold. |

GitHub Actions pins each action to a commit. New pushes to a pull request cancel its older checks. Manual runs and pushes to main run independently.

## Dependency updates

Give the [Renovate GitHub App](https://github.com/apps/renovate) access to each new repository. Renovate proposes updates for review, including pinned actions. It groups the Effect runtime with its adapters, the compiler with its lint tooling, and Stryker with its runner. Check the compatibility table below before merging tooling updates.

## Workspace and runtime

pnpm pins the runtime and package manager through `devEngines`. CI reads both versions from package.json. Exact versions and the lockfile make upgrades reviewable. The catalog keeps Effect and its adapters aligned. Each consumer still declares its dependencies.

Node runs erasable TypeScript directly. A single strict, no-emit project works while all packages share the same runtime and globals. Add separate tsconfigs when a browser, worker or published package needs different libraries, declarations or build output. A shared project alone cannot enforce package boundaries.

## TypeScript and Effect

Use the [Effect TSGo compatibility table](https://github.com/Effect-TS/tsgo#supported-package-versions) before upgrading TypeScript, Oxlint or oxlint-tsgolint. The starter pairs @effect/tsgo 0.78.0 with TypeScript 7.0.2, Oxlint 1.97.0 and oxlint-tsgolint 7.0.2009. Oxlint 1.98.0 was outside this release's supported range.

The scripts launch the Effect binaries directly. This keeps installation independent of patches to node_modules. Stock editor binaries may show different results. Use `pnpm lint` to reproduce CI. The bundled Oxlint builds require glibc on Linux.

- The recommended Effect preset enables type-aware linting. Warnings fail the check. The compiler owns type errors, so Oxlint's extra type-check pass is off. The language-service setting suppresses duplicate Effect diagnostics.
- Allow only the two unstable entry points used by the sample. Remove their allowances when replacing the example. Review any new unstable API individually.
- Oxlint checks correctness, cycles and explicit `any`. Oxfmt owns layout and import sorting. Oxfmt leaves Markdown prose wrapping to the author and skips generated reports and the lockfile.
- Knip checks entry exports because every consumer of these private packages should be visible here. Revisit that choice for a published library. The language-service name in tsconfig is a configuration key consumed by Effect TSGo, hence the single dependency exception.

## Tests and mutation testing

Vitest fails on an empty suite or a focused test. Use `it.effect` for Effect programs. The CLI tests spawn Node so they also exercise package resolution, argument handling and stdout.

Stryker changes application, library and tool source, excluding tests and `main.ts` process entry points. Keep behaviour in imported modules. Subprocesses do not share the test worker's mutation state. Per-test coverage selects relevant tests for each mutant. The score only describes the selected source.

Stryker 10.1.1 calls the removed TypeScript API `parseConfigFileTextToJson` when rewriting tsconfig paths in its sandbox. The deliberately absent `stryker-skips-tsconfig-rewrite.json` bypasses that step. The current config extends installed packages and has no external project references. Recheck this workaround when changing that layout or upgrading Stryker.
