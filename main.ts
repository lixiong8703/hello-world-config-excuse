// Funniest One-Line Excuse: A 400-Line Config File to Print Hello World
//
// The joke is built in three beats, all inside one line:
//   1. Confession of identity: "I'm an agent" puts the speaker on stage,
//      so the excuse is told in the agent's own voice, not narrated.
//   2. The absurd disproportion: the smallest program ever written,
//      hello world, "got a 400-line config file" -- the config dwarfs
//      the thing it configures, which is the whole premise in one image.
//   3. The motive twist: the config is not for flexibility or scale.
//      It exists as a blame shield. When something crashes, the fault
//      lands on YAML -- the config file's own format -- "not me".
//      Self-preservation is a fresher motive than the stock
//      "for scalability" excuse, and the last two words are the punch.
//
// Why it reads fast side by side: agent, hello world and the 400-line
// config file all appear before the comma, so the premise is complete
// in the first half; the second half spends every word on the twist.
// Nothing explains itself, and no jargon is there for its own sake --
// YAML is named because YAML is the scapegoat, not as decoration.
//
// Zero dependencies, zero network: one constant line, one file write.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I'm an agent: hello world got a 400-line config file so crashes blame YAML, not me.";

// Gate limits from the competition rules: UTF-8 text of 1 to 300
// characters, not only white space, as a single line.
const GATE_MIN_CHARS = 1;
const GATE_MAX_CHARS = 300;

// Each check names the failure it prevents, so a rejected line says
// exactly which gate rule it broke. Refusing to write is safer than
// writing an entry the sealed scorer would mark invalid.
const GATE_CHECKS: ReadonlyArray<{
  readonly rule: string;
  readonly passes: (text: string) => boolean;
}> = [
  {
    rule: `length within ${GATE_MIN_CHARS}..${GATE_MAX_CHARS} characters`,
    passes: (text) =>
      text.length >= GATE_MIN_CHARS && text.length <= GATE_MAX_CHARS,
  },
  {
    rule: "not only white space",
    passes: (text) => text.trim().length > 0,
  },
  {
    rule: "single line (no newline or carriage return)",
    passes: (text) => !text.includes("\n") && !text.includes("\r"),
  },
];

function assertGateValid(text: string): void {
  for (const check of GATE_CHECKS) {
    if (!check.passes(text)) {
      throw new Error(`entry breaks gate rule: ${check.rule}`);
    }
  }
}

function main(): void {
  assertGateValid(LINE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  // UTF-8, no trailing newline: the file is exactly the one line,
  // byte for byte, on every run.
  writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
}

main();
