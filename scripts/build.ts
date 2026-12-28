// Copy the static site into dist, preserving legacy URLs and original images.
import { cp, mkdir, rm } from "node:fs/promises";
import { basename, join, resolve } from "node:path";

const root = resolve(import.meta.dir, "..");
const out = join(root, "dist");
const entries = ["index.html", "_redirects", "main.css", "assets", "img", "paula", "justin", "brian", "vendor", "css", "js"];
const privateOriginal = join(root, "brian", "img", "brian-feb2025-elbow-falls.jpg");

await rm(out, { recursive: true, force: true });
await mkdir(out, { recursive: true });
for (const entry of entries) {
  await cp(join(root, entry), join(out, entry), {
    recursive: true,
    filter: (source) => {
      const name = basename(source);
      return source !== privateOriginal && !name.startsWith(".") && name !== "NOTES.md";
    },
  });
}
console.log(`Static site built in ${out}`);
