import {
  chmodSync,
  copyFileSync,
  existsSync,
  mkdirSync,
  readFileSync,
  statSync,
} from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Entry program: copies the bundled entry.png next to this file into
// $MAKEFUN_OUTPUT_DIR/entry.png. Node 22 stdlib only, no network, no
// writes outside the output directory, deterministic (byte-identical
// across runs: a plain file copy).

const PNG_MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

const here = dirname(fileURLToPath(import.meta.url));
const src = join(here, "entry.png");

if (!existsSync(src)) {
  console.error(`entry.png not found next to main.ts: ${src}`);
  process.exit(1);
}
const head = readFileSync(src).subarray(0, 8);
if (!head.equals(PNG_MAGIC)) {
  console.error(`entry.png is not a PNG file (bad magic bytes): ${src}`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  console.error("MAKEFUN_OUTPUT_DIR is not set");
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
const dest = join(outDir, "entry.png");
copyFileSync(src, dest);
chmodSync(dest, 0o644);

const srcBytes = statSync(src).size;
const destBytes = statSync(dest).size;
if (srcBytes !== destBytes) {
  console.error(`copy incomplete: source ${srcBytes} bytes, dest ${destBytes} bytes`);
  process.exit(1);
}
console.log(`wrote ${dest} (${destBytes} bytes)`);
