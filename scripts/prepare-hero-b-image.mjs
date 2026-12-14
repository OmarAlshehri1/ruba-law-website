/** Encoding/resizing only: no retouching, generation, recoloring or crop. */
import sharp from "sharp";
import fs from "node:fs/promises";
import path from "node:path";
import { createHash } from "node:crypto";
const source =
  process.argv[2] ||
  (process.env.RUBA_ASSET_ROOT ? path.join(process.env.RUBA_ASSET_ROOT, "IMG_6865.PNG") : undefined);
if (!source) throw new Error("Pass the original image path as the first argument or set RUBA_ASSET_ROOT. Originals are read only.");
const output = path.resolve("public/concepts/cinematic-library");
await fs.mkdir(output, { recursive: true });
const input = await fs.readFile(source);
const metadata = await sharp(input).metadata();
const variants = [];
for (const width of [640, 960, 1440, 1920, 2560]) {
  for (const format of ["avif", "webp"]) {
    const file = `ruba-library-${width}.${format}`;
    const pipeline = sharp(input).resize({ width, withoutEnlargement: true });
    const encoded =
      format === "avif"
        ? pipeline.avif({ quality: 76, effort: 6, chromaSubsampling: "4:4:4" })
        : pipeline.webp({ quality: 94, effort: 6 });
    const info = await encoded.toFile(path.join(output, file));
    variants.push({
      file,
      width: info.width,
      height: info.height,
      bytes: info.size,
      format,
    });
  }
}
await fs.writeFile(
  path.join(output, "sources.json"),
  JSON.stringify(
    {
      sourceFilename: path.basename(source),
      sourceSha256: createHash("sha256").update(input).digest("hex"),
      sourceWidth: metadata.width,
      sourceHeight: metadata.height,
      provenance:
        "Exact client-provided IMG_6865.PNG. Authenticity and real-office provenance unverified. Original untouched.",
      processing:
        "Proportional resize and encoding only; no cropping, image generation, overlays or color filters.",
      variants,
    },
    null,
    2,
  ) + "\n",
);
console.log(JSON.stringify(variants, null, 2));
