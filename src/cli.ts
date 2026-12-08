#!/usr/bin/env node
import { createInterface } from "node:readline/promises";
import { run } from "./cm.js";

async function confirm(): Promise<string> {
  const prompt = createInterface({
    input: process.stdin,
    output: process.stdout,
  });
  try {
    return await prompt.question("Commitar? [s/N] ");
  } finally {
    prompt.close();
  }
}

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
