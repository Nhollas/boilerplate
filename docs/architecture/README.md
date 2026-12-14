# Architecture

The [CLI](../../apps/cli/src/main.ts) reads the command line, runs the Effect and writes to stdout. The [greeting package](../../packages/greeting/src/index.ts) trims the input and returns either a greeting or a typed failure. The CLI owns the fallback so another caller can handle a blank name differently.

![Sequence showing a greeting and the fallback for blank input](overview.svg)

Keep application wiring in `apps/`, reusable behaviour in `packages/` and development utilities in `tools/`. Packages should work without importing an app.

Edit [the PlantUML source](overview.puml) and run `plantuml -tsvg docs/architecture/overview.puml` from the root. Commit both files so GitHub can display the diagram.

Record decisions with lasting trade-offs in [an ADR](../adr/template.md). Copy the template to `docs/adr/NNNN-short-title.md` and link it from the relevant section here.
