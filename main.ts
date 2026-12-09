// Best Excuse Wins — a single-sentence deadline excuse, written deterministically.
// The parrot, regrettably, has excellent diction and no mercy.
import * as fileSystem from "node:fs";
import * as pathTools from "node:path";

const settings = {
  destinationFolder: process.env.ENTRY_OUTPUT_DIR ?? "/output",
  fileName: "entry.txt",
  characterBudget: 140,
  excuse:
    "My upstairs neighbor's parrot learned my password, locked me out, and now only repeats the deadline back in a mocking voice.",
};

function validate(candidate: string): void {
  const trimmed = candidate.trim();
  if (trimmed.length === 0) {
    throw new Error("excuse must not be empty");
  }
  if (trimmed.length + 1 > settings.characterBudget) {
    throw new Error(`excuse exceeds ${settings.characterBudget} characters including newline`);
  }
  const sentenceEndings = trimmed.match(/[.!?]/g) ?? [];
  if (sentenceEndings.length !== 1 || !trimmed.endsWith(".")) {
    throw new Error("excuse must be exactly one sentence ending with a period");
  }
  if (trimmed.includes("\n")) {
    throw new Error("excuse must fit on one line");
  }
}

function emitExcuse(): string {
  validate(settings.excuse);
  const payload = `${settings.excuse}\n`;
  fileSystem.mkdirSync(settings.destinationFolder, { recursive: true });
  const targetPath = pathTools.join(settings.destinationFolder, settings.fileName);
  fileSystem.writeFileSync(targetPath, payload, "utf8");
  return targetPath;
}

const writtenTo = emitExcuse();
console.log(`Wrote ${settings.excuse.length + 1} bytes to ${writtenTo}`);
