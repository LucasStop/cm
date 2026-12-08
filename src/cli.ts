#!/usr/bin/env node
import { ask, run } from "./cm.js";

const confirm = () => ask(process.stdin, process.stdout);

const args = process.argv.slice(2);
if (args.length > 0) {
  console.log(
    "Uso: cm (sugere o commit do que está em stage e pede confirmação)",
  );
  process.exitCode = ["--help", "-h"].includes(args[0]!) ? 0 : 1;
} else {
  const interactive = process.stdin.isTTY && process.stdout.isTTY;
  run(interactive ? confirm : undefined, console.log).catch((error: Error) => {
    console.error(error.message);
    process.exitCode = 1;
  });
}
