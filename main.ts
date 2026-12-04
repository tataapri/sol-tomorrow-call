// SOL Tomorrow: The Sharpest Call Wins
// Program deterministik dan self-contained: teks call ditulis sebagai
// konstanta di bawah (berdasarkan harga live saat build: SOL $66,57
// +1,4% 24j, BTC $50.620 -6,4% 24j per CoinGecko, 4 Des 2026 ~16:50 WIB).
// Tidak ada fetch network di sini; grader berjalan tanpa network.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "SOL closes tomorrow near $62-$64 as Bitcoin's flush below $52,000 drags the market lower and SOL's bounce off $66 fades into thin year-end liquidity. A daily close back above $68 invalidates the call.";

mkdirSync("/output", { recursive: true });
writeFileSync(join("/output", "entry.txt"), ENTRY, "utf8");
