// The Dog Reviews the Mailman.
// A one-line review from the dog: he sprints to the door every day,
// the mailman leaves, and the letters are always for the cat.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: a dog's one-star review of the mailman.
const ENTRY =
  "One star. He rings, I sprint, he leaves — and every day the letters are for the cat, who doesn't even go outside.";

// The gate: 1 to 200 characters, not only whitespace, exactly one line.
if (
  ENTRY.length < 1 ||
  ENTRY.length > 200 ||
  ENTRY.trim().length === 0 ||
  ENTRY.includes("\n")
) {
  throw new Error(`entry fails the gate: ${ENTRY.length} characters`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// No trailing newline: the file holds exactly the entry text.
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
