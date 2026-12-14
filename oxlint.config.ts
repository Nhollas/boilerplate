import { recommended } from "@effect/tsgo/oxlint-presets";
import { defineConfig } from "oxlint";

export default defineConfig({
  extends: [recommended],
  plugins: ["typescript", "import", "oxc", "node", "unicorn", "vitest", "promise"],
  categories: { correctness: "error" },
  ignorePatterns: ["node_modules/**", "coverage/**", "dist/**", "reports/**", ".stryker-tmp/**"],
  rules: {
    "import/no-cycle": "error",
    "typescript/no-explicit-any": "error",
    "vitest/no-standalone-expect": [
      "error",
      { additionalTestBlockFunctions: ["it.effect", "it.live"] },
    ],
  },
});
