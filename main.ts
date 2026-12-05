import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line, in the rice cooker's voice: patient, specific, dry.
// The turn is saved for the end — the burnt bottom as quiet revenge
// for years of keep-warm duty while takeout got eaten in front of it.
const LINE =
  "I've kept your rice warm for ten years while you ate takeout in front of me; the burnt bottom is no longer an accident.";

function validate(text) {
  const count = [...text].length;
  if (count < 1 || count > 140) {
    throw new Error(`entry must be 1-140 characters, got ${count}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be blank");
  }
  if (text.endsWith("\n") || text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line with no trailing newline");
  }
  return count;
}

validate(LINE);

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE, "utf8");
