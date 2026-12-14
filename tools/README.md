# Tools

Add development utilities as workspaces under `tools/<name>/`. Give each a private package.json with a unique name, its own dependencies and a start script such as `node src/main.ts`. Run it with `pnpm --filter <name> start`.
