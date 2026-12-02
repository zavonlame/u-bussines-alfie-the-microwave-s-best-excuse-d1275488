// The Microwave's Best Excuse — one deadpan line, written to entry.txt.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const FALLBACK =
  "I spun it faithfully and beeped with total confidence — the heating element was apparently just there as a spectator.";

function loadExcuse(): string {
  try {
    const here = dirname(fileURLToPath(import.meta.url));
    const text = readFileSync(join(here, "entry.txt"), "utf8").trim();
    if (text.length >= 1 && text.length <= 280) return text;
  } catch {
    // fall through to the embedded line
  }
  return FALLBACK;
}

const excuse = loadExcuse();
// Gate guard: the sealed scorer wants 1..280 chars of non-blank UTF-8.
if (excuse.trim().length === 0 || excuse.length > 280 || excuse.includes("\n")) {
  throw new Error("excuse outside gate bounds");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), excuse + "\n", "utf8");
