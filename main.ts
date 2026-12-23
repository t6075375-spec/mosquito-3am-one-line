// The Mosquito That Found You at 3 A.M.: One Line
// A tiny Node 22 program: it validates one funny line
// and writes it where the grader looks.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The trusted ceiling fan is the mosquito's accomplice,
// not the sleeper's bodyguard: it spun all night while
// the mosquito dined on the one ankle outside the blanket.
const LINE =
  "3:14 a.m., under your trusted, wobbling fan: " +
  "I bit your left ankle. He spun. I dined.";

const LIMIT = 100;

function validate(text: string): void {
  if (!text.trim()) throw new Error("line must not be blank");
  if (text.includes("\n")) throw new Error("line must be one line");
  if (text.length > LIMIT) {
    throw new Error(`line is ${text.length} chars, limit ${LIMIT}`);
  }
  // The brief demands all three: the time, the place in
  // the room, and the spot on the body that got bitten.
  for (const needed of ["3:14 a.m.", "fan", "left ankle"]) {
    if (!text.includes(needed)) {
      throw new Error(`line is missing: ${needed}`);
    }
  }
}

function outputDir(): string {
  const env = process.env.MAKEFUN_OUTPUT_DIR;
  if (env) return env;
  try {
    mkdirSync("/output", { recursive: true });
    return "/output";
  } catch {
    return join(process.cwd(), "out");
  }
}

validate(LINE);
const dir = outputDir();
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), LINE, "utf8");
console.log(LINE);
console.log(`line written: ${LINE.length}/${LIMIT} characters`);
