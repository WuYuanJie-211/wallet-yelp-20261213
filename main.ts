import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entry =
  "Zero stars: he keeps paying for a gym membership solely to sponsor the smoothie bar next door.";

const byteLength = Buffer.byteLength(entry, "utf8");
if (byteLength < 1 || byteLength > 199 || /[\r\n]/.test(entry)) {
  throw new Error(`entry must be one line of 1-199 UTF-8 bytes, got ${byteLength}`);
}

const outputPath = process.env.ENTRY_OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, entry, { encoding: "utf8", mode: 0o644 });
chmodSync(outputPath, 0o644);
