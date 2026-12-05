// Rapid BTC Call Sprint — one committed call on where Bitcoin goes next
// after the drop below $46,000.
//
// Facts used (CoinGecko, verified by coordinator minutes before the build):
// BTC $44,067, down 17.2% in 24h, 24h volume $95.7B; daily closes
// $58,890 -> $52,886 -> $45,365 -> $44,067. About 25% down in two days,
// broke below $46,000, no bounce yet, huge capitulation volume.
//
// The call: a bounce. A 17% flush on $96B volume is capitulation, so the
// sellers are spent and Bitcoin reclaims $50,000 by Sunday.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Bitcoin reclaims $50,000 by Sunday: a 17% flush on $96B volume is capitulation, and the sellers are spent.";

// Gate the line the same way the sealed scorer does: 1-160 chars, one
// line, not only whitespace, no trailing newline.
if (LINE.length < 1 || LINE.length > 160) {
  throw new Error(`entry line is ${LINE.length} chars, must be 1-160`);
}
if (LINE.includes("\n") || LINE.trim().length === 0) {
  throw new Error("entry line must be a single non-blank line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });

const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");
try {
  chmodSync(outPath, 0o644);
} catch {
  // The grader may own the output directory; a failed chmod is not fatal.
}
