// Writes ready-sized WebP copies of every picture to public/_img, so the site
// never depends on a paid image service. Runs before `dev` and `build`.
import { mkdir, readdir, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import widths from "../src/lib/image-widths.json" with { type: "json" };

const root = path.resolve(import.meta.dirname, "../public");
const time = (f) => stat(f).then((s) => s.mtimeMs, () => 0);

async function* pictures(dir) {
  for (const e of await readdir(path.join(root, dir), { withFileTypes: true })) {
    const rel = `${dir}/${e.name}`;
    if (e.isDirectory()) yield* pictures(rel);
    else if (/\.(jpe?g|png)$/i.test(e.name)) yield rel;
  }
}

let made = 0;
for (const dir of ["images", "brand"]) {
  for await (const file of pictures(dir)) {
    const source = path.join(root, file);
    const changed = await time(source);
    await Promise.all(widths.map(async (w) => {
      const out = path.join(root, "_img", String(w), `${file}.webp`);
      if ((await time(out)) >= changed) return;
      await mkdir(path.dirname(out), { recursive: true });
      await sharp(source).resize({ width: w, withoutEnlargement: true }).webp({ quality: 78 }).toFile(out);
      made++;
    }));
  }
}
console.log(`Images ready (${made} written).`);
