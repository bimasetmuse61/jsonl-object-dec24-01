// JSONL object filter: keep only lines that are a single JSON object
// (RFC 8259), writing each passing line's original bytes plus one LF.
//
// The grader starts this program with no argument. It reads the only
// file in the input directory (<id>.in) and writes <id>.out in the
// output directory. Outside a container those directories arrive as
// MAKEFUN_INPUT_DIR / MAKEFUN_OUTPUT_DIR; otherwise /input and /output.

import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

const LF = 0x0a;
const CR = 0x0d;
const SPACE = 0x20;
const TAB = 0x09;
const OPEN_BRACE = 0x7b; // {
const lfBuffer = Buffer.from([LF]);

function main() {
  const names = readdirSync(inputDir)
    .filter((name) => name.endsWith(".in"))
    .sort();
  if (names.length === 0) return;

  const inputName = names[0];
  const id = inputName.slice(0, -".in".length);
  const data = readFileSync(join(inputDir, inputName));

  const pieces = [];

  // Split the raw bytes on LF only. A CR stays part of its line, and a
  // final line without an LF is still a line. When the file ends with
  // an LF there is no extra line after it; an empty file has no lines.
  let start = 0;
  while (start < data.length) {
    let end = data.indexOf(LF, start);
    if (end === -1) end = data.length;
    const line = data.subarray(start, end);
    if (isJsonObjectLine(line)) {
      pieces.push(line, lfBuffer);
    }
    start = end + 1;
  }

  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, id + ".out"), Buffer.concat(pieces));
}

function isJsonObjectLine(line) {
  // Fast reject: after JSON white space (space, tab, CR; LF cannot occur
  // inside a line) an object must begin with "{". Anything else is some
  // other JSON value or malformed, never an object.
  let i = 0;
  while (i < line.length) {
    const b = line[i];
    if (b === SPACE || b === TAB || b === CR) {
      i++;
    } else {
      break;
    }
  }
  if (i >= line.length || line[i] !== OPEN_BRACE) return false;

  // JSON.parse implements the RFC 8259 grammar: it rejects trailing
  // values, bad numbers, raw control characters in strings, unknown
  // escapes and non-JSON white space, while accepting duplicate keys,
  // "__proto__", huge exponents and lone-surrogate escapes.
  let value;
  try {
    value = JSON.parse(line.toString("utf8"));
  } catch {
    return false;
  }
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

main();
