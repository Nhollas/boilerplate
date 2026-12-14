import { argv } from "node:process";

import { NodeRuntime } from "@effect/platform-node";
import { greet } from "@lib/greeting";
import { Console, Effect } from "effect";

greet(argv.slice(2).join(" ")).pipe(
  Effect.orElseSucceed(() => "Hello, world!"),
  Effect.flatMap(Console.log),
  NodeRuntime.runMain,
);
