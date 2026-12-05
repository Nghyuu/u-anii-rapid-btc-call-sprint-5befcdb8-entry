// Rapid BTC Call Sprint — entry 2.
//
// One tight line: Bitcoin closes Sunday at $47,500, riding the bounce off
// the $41,541 flash low that held on $109B of volume, with $43,000 as the
// level that would prove the call wrong. The gate allows 1–160 characters,
// so the line is checked against that bound before it is written.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const call =
  "Bitcoin closes Sunday at $47,500: the $41,541 flash low held on $109B volume, so the bounce runs through $46,000 — wrong if $43,000 breaks.";

if (call.length < 1 || call.length > 160 || call.trim().length === 0) {
  throw new Error(`entry line is ${call.length} characters, outside the 1-160 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, call, "utf8");
chmodSync(target, 0o644);
