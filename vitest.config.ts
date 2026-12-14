import { defineConfig } from "vitest/config";

export default defineConfig({
  test: { allowOnly: false, include: ["{apps,packages,tools}/*/src/**/*.test.ts"] },
});
