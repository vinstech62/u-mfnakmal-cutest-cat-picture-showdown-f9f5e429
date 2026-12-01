import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const src = readFileSync(new URL("cat.jpg", import.meta.url));
const out = process.env.OUTPUT_PATH || "/output/entry.png";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, src);
console.log(`Wrote ${src.length} bytes to ${out}`);