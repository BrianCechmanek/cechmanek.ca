// Optional: regenerate the checked-in WebP derivatives. Requires ImageMagick 7 (magick).
// Originals are never overwritten; the normal site build does not need ImageMagick.
import { mkdir } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";

const root = resolve(import.meta.dir, "..");
const jobs: [string, string, number][] = [
  ["img/paula.png", "img/optimized/paula.webp", 700],
  ["img/brian.jpg", "img/optimized/brian.webp", 700],
  ["paula/images/profile_1.jpg", "paula/images/optimized/profile.webp", 600],
  ["paula/images/templehike-medium.png", "paula/images/optimized/templehike.webp", 1000],
  ["paula/images/2017-retinal-paper.png", "paula/images/optimized/2017-retinal-thumb.webp", 700],
  ["paula/images/2015-rho-kinase-vertical.png", "paula/images/optimized/2015-rho-thumb.webp", 700],
  ["paula/images/trees_2023.png", "paula/images/optimized/trees-2023-thumb.webp", 650],
  ["paula/images/trees_2023.png", "paula/images/optimized/trees-2023-large.webp", 1600],
  ["justin/img/mudhero.png", "justin/img/optimized/mudhero.webp", 600],
  ["brian/img/portfolio/alta-small.png", "brian/img/portfolio/optimized/alta-small.webp", 400],
  ["brian/img/portfolio/alta-large.png", "brian/img/portfolio/optimized/alta-large.webp", 800],
];
for (const name of ["foothills", "purple", "paintbrushes", "trees", "ballet", "elegance", "temple", "waterfall"]) {
  jobs.push([`paula/images/${name}_sm.png`, `paula/images/optimized/${name}-large.webp`, 1600]);
}
for (let i = 1; i <= 6; i++) {
  jobs.push([`justin/img/portfolio${i}.png`, `justin/img/optimized/portfolio${i}-thumb.webp`, 650]);
}
for (const name of ["1248812", "Solder", "dog1", "dog2", "dog3"]) {
  jobs.push([`justin/img/portfolio/${name}.jpg`, `justin/img/optimized/${name}-large.webp`, 1920]);
}
jobs.push(["justin/img/portfolio3.png", "justin/img/optimized/portfolio3-large.webp", 1600]);

if (!Bun.which("magick")) throw new Error("ImageMagick 7 (magick) is required to regenerate images.");
for (const [source, target, size] of jobs) {
  const output = join(root, target);
  await mkdir(dirname(output), { recursive: true });
  const command = Bun.spawn(["magick", join(root, source), "-auto-orient", "-resize", `${size}x${size}>`, "-strip", "-quality", "86", output], { stdout: "inherit", stderr: "inherit" });
  if ((await command.exited) !== 0) throw new Error(`Image conversion failed: ${source}`);
  console.log(`${source} -> ${target}`);
}
