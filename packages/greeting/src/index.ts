import { Effect } from "effect";

export const greet = (input: string): Effect.Effect<string, "EmptyName"> => {
  const name = input.trim();
  return name === "" ? Effect.fail("EmptyName" as const) : Effect.succeed(`Hello, ${name}!`);
};
