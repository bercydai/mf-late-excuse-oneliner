import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_LINE =
  "Sorry I'm late—I saw you on the 8:15 train and rode three stops past the office so we wouldn't have to walk from the station together.";

if (ENTRY_LINE.includes("\n") || [...ENTRY_LINE].length > 200) {
  throw new Error("Entry violates single-line or 200-character limit");
}

const outDir = process.env.LOCAL_OUT_DIR || "/output";
mkdirSync(outDir, { recursive: true, mode: 0o755 });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, ENTRY_LINE, { encoding: "utf8", mode: 0o644 });
chmodSync(outFile, 0o644);
