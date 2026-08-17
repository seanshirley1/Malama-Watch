import sharp from "sharp";
import { fileURLToPath } from "url";
import { dirname, join } from "path";
import { mkdirSync } from "fs";

const __dirname = dirname(fileURLToPath(import.meta.url));
const srcSvg = join(__dirname, "icon.svg");
const outDir = join(__dirname, "..", "public", "icons");

mkdirSync(outDir, { recursive: true });

const sizes = [180, 192, 512];

for (const size of sizes) {
  const outPath = join(outDir, `icon-${size}.png`);
  await sharp(srcSvg).resize(size, size).png().toFile(outPath);
  console.log(`wrote ${outPath}`);
}

// Maskable icon: same art with extra padding so OS can safely crop to a circle.
const maskablePath = join(outDir, "icon-maskable-512.png");
await sharp(srcSvg)
  .resize(320, 320)
  .extend({ top: 96, bottom: 96, left: 96, right: 96, background: "#0e7490" })
  .png()
  .toFile(maskablePath);
console.log(`wrote ${maskablePath}`);
