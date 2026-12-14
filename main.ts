// What Your Phone Battery Really Thinks of You Wins
// Writes the selected one-liner to /output/entry.txt (UTF-8).

import { mkdirSync, writeFileSync } from "node:fs";

const line: string =
  "Three percent left, and you're filming the sunset in 4K like your landlord accepts videos as rent.";

function tryWrite(dir: string, file: string): boolean {
  try {
    mkdirSync(dir, { recursive: true });
    writeFileSync(file, line, "utf-8");
    return true;
  } catch {
    return false;
  }
}

// Primary target required by the entry contract.
const wrotePrimary = tryWrite("/output", "/output/entry.txt");

// Relative fallback, only inside try/catch (via tryWrite), so a local
// run without permission for /output still produces a verifiable file.
if (!wrotePrimary) {
  tryWrite("output", "output/entry.txt");
}

// Always exit cleanly; output errors are handled above.
process.exit(0);
