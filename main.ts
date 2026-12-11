import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Restart Required to Update: The Honest One-Line Popup.
// Bounty brief: one line, at most 199 characters — the brutally honest
// version of the restart-to-update popup, with no prefix or button text.
//
// This program emits exactly that single line (plus a trailing newline) to
// entry.txt inside the output directory.

// The entry text: the popup finally says what it means.
const ENTRY =
  "We're rebooting to install the update you ignored for 19 days, and your unsaved work is collateral damage.";

// Write the entry to <entryDir>/entry.txt, creating the directory if needed.
const entryDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(entryDir, { recursive: true });
writeFileSync(join(entryDir, "entry.txt"), ENTRY + "\n", "utf8");
