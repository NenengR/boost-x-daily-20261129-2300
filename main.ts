// Entry program for the boost-x bounty (Node 22, standard library only).
// The entry is the four quote posts themselves on X; this program only
// copies POSTS.json from the repository root to the output directory and
// exits 0. The house reads POSTS.json from the repository and reads each
// post's reposts, quotes and likes from X to compute the score, so nothing
// this program writes is scored. (Revision: clarified that the score comes
// from the house's reading of X, not from this program's output.)
//
// Run it outside the grader container with:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(OUTPUT_DIR, { recursive: true });

try {
  copyFileSync(join(BOT_DIR, "POSTS.json"), join(OUTPUT_DIR, "POSTS.json"));
} catch (err) {
  console.error(`POSTS.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}

console.log("POSTS.json copied to", join(OUTPUT_DIR, "POSTS.json"));
