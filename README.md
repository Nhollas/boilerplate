# Boilerplate

A pnpm workspace for TypeScript and Effect. One small CLI shows how to share code across packages, handle a typed failure and test both the library and the running application.

## Start a project

Choose **Use this template** on GitHub, create a repository and clone it. With the Node.js and pnpm versions in [package.json](package.json) installed, run the following from the root.

```sh
pnpm install --frozen-lockfile
pnpm start Ada Lovelace
# Hello, Ada Lovelace!
pnpm check
```

Try `pnpm start` without a name. The [library](packages/greeting/src/index.ts) rejects blank input and the [CLI](apps/cli/src/main.ts) decides how to recover.

## Make it yours

1. Rename the root package and replace the CLI and greeting example. Update the workspace dependency, import and root start script together.
2. Put executables in `apps/*`, shared code in `packages/*` and development utilities in [tools](tools). Give each workspace a private ESM manifest. Use `workspace:*` for local dependencies and `catalog:` for shared Effect versions.
3. Keep source and colocated `*.test.ts` files in each workspace's `src/`. Run `pnpm install` after manifest changes and commit the lockfile.
4. Update the [architecture diagram](docs/architecture/README.md), record decisions with the [ADR template](docs/adr/template.md) and choose a license for your project.

## Development

| Command | Purpose |
| --- | --- |
| `pnpm check` | Run the same formatting, lint, dependency, type and test checks as CI |
| `pnpm format` | Format files and sort imports |
| `pnpm lint` / `pnpm lint:fix` | Check type-aware rules or apply available fixes |
| `pnpm knip` | Find unused files, dependencies and exports |
| `pnpm typecheck` | Check the whole workspace with native TypeScript |
| `pnpm test` / `pnpm test:watch` | Run Vitest once or watch for changes |
| `pnpm mutation` | Run Stryker and open the resulting `reports/mutation/mutation.html` manually |

Husky formats staged files and lints staged TypeScript. Use Conventional Commits such as `feat(greeting): support nicknames` or `chore: update dependencies`. If you include a scope, use a workspace name without its namespace or `global`.

See [the tooling decisions](docs/tooling.md) for trade-offs, upgrade notes and when to change the defaults.
