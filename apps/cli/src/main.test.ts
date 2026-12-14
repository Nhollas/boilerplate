import { execFileSync } from "node:child_process";
import { execPath } from "node:process";
import { fileURLToPath } from "node:url";

import { expect, it } from "vitest";

const run = (...args: string[]) =>
  execFileSync(execPath, [fileURLToPath(new URL("./main.ts", import.meta.url)), ...args], {
    encoding: "utf8",
  });

it("preserves a name supplied as separate words", () => {
  expect(run("Ada", "Lovelace")).toBe("Hello, Ada Lovelace!\n");
});

it("falls back to world when no name is supplied", () => {
  expect(run()).toBe("Hello, world!\n");
});
