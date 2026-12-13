// @ts-nocheck: build-time Node code, and this repo does not install @types/node.
/* Pixel size of a WebP in public/, read from its header at build time so share
   tags stay right when a photo is swapped for a real one. */
import { readFileSync } from "node:fs";
import { join } from "node:path";

export function webpSize(src: string): { width: number; height: number } {
  const b = readFileSync(join(process.cwd(), "public", src));
  const chunk = b.toString("ascii", 12, 16);
  if (chunk === "VP8 ") return { width: b.readUInt16LE(26) & 0x3fff, height: b.readUInt16LE(28) & 0x3fff };
  if (chunk === "VP8L") {
    const bits = b.readUInt32LE(21);
    return { width: (bits & 0x3fff) + 1, height: ((bits >>> 14) & 0x3fff) + 1 };
  }
  if (chunk === "VP8X") return { width: b.readUIntLE(24, 3) + 1, height: b.readUIntLE(27, 3) + 1 };
  throw new Error(`Not a WebP file: ${src}`);
}
