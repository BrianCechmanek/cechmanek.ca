import { describe, expect, test } from "bun:test";
import { readFile } from "node:fs/promises";
import { join, resolve } from "node:path";

const dist = resolve(import.meta.dir, "..", "dist");
const pages = ["/", "/paula/", "/justin/", "/brian/", "/brian/zpm/", "/brian/wishlist/", "/brian/heart/"];

describe("static build", () => {
  for (const page of pages) {
    test(`${page} and its local media and scripts exist`, async () => {
      const html = await readFile(join(dist, page, "index.html"), "utf8");
      expect(html).not.toContain("/__dev/version");
      const sources: string[] = [];
      const parser = new HTMLRewriter();
      for (const tag of ["img", "script", "button", "iframe", "source"]) {
        parser.on(tag, { element(element) {
          for (const attribute of ["src", "data-src"]) {
            const value = element.getAttribute(attribute);
            if (value) sources.push(value);
          }
        } });
      }
      await parser.transform(new Response(html)).text();
      for (const source of sources) {
        const url = new URL(source, `https://example.test${page}`);
        if (url.origin !== "https://example.test") continue;
        if (!(await Bun.file(join(dist, decodeURIComponent(url.pathname))).exists())) {
          throw new Error(`${page} references missing file ${url.pathname}`);
        }
      }
    });
  }

  test("the original photo with location metadata is not published", async () => {
    expect(await Bun.file(join(dist, "brian/img/brian-feb2025-elbow-falls.jpg")).exists()).toBe(false);
    expect(await Bun.file(join(dist, "brian/img/brian-elbow-falls-thumbnail.jpg")).exists()).toBe(true);
  });

  test("Netlify redirects are included unchanged", async () => {
    const rules = await readFile(join(dist, "_redirects"), "utf8");
    expect(rules).toBe(await readFile(resolve(import.meta.dir, "..", "_redirects"), "utf8"));
    expect(rules).toMatch(/\/grant\s+\/justin\/\s+301/);
    expect(rules).toMatch(/\/grant\/\*\s+\/justin\/:splat\s+301/);
  });
});
