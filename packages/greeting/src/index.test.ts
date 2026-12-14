import { expect, it } from "@effect/vitest";
import { Effect } from "effect";

import { greet } from "./index.ts";

it.effect("greets the trimmed name", () =>
  Effect.gen(function* () {
    expect(yield* greet("  Ada Lovelace  ")).toBe("Hello, Ada Lovelace!");
  }),
);

it.effect("rejects blank names", () =>
  Effect.gen(function* () {
    expect(yield* Effect.flip(greet("  "))).toBe("EmptyName");
  }),
);
