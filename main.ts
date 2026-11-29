// news-image-20261129 v2 — copy program (Node 22, standard library only).
// The picture itself is typeset HTML/CSS with AI-drawn illustrations,
// rendered once to entry.png; this program only places that file where
// the grader expects it, so the output is byte-identical every run.
import { copyFileSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const src = join(here, "entry.png");
const dst = join(outDir, "entry.png");
copyFileSync(src, dst);

// Gate self-check: the picture must be a whole PNG, at most 1 MiB, and
// at most 1024x1024. The PNG header carries the dimensions at bytes 16-23.
const buf = readFileSync(dst);
const width = buf.readUInt32BE(16);
const height = buf.readUInt32BE(20);
const bytes = statSync(dst).size;
const ok =
  buf.subarray(1, 4).toString("latin1") === "PNG" &&
  bytes <= 1024 * 1024 &&
  width <= 1024 &&
  height <= 1024;
console.log(`entry.png: ${width}x${height}, ${bytes} bytes, gate ${ok ? "OK" : "FAIL"}`);
if (!ok) process.exit(1);
