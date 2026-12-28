// Local static preview: bun serve.ts [port]
import { statSync, watch } from "node:fs";
import { resolve, sep } from "node:path";

const root = import.meta.dir;
const port = Number(process.argv[2] ?? 3000);
let version = 0;
watch(root, { recursive: true }, (_event, filename) => {
  const name = filename?.toString() ?? "";
  if (!name || /(^|\/)(\.git|trials|dist|node_modules)(\/|$)/.test(name) || /(^|\/)\.|\.sw[op]$/.test(name)) return;
  version++;
});

const reloadScript = (initialVersion: number) => `<script>
(() => {
  let version = '${initialVersion}';
  setInterval(async () => {
    try {
      const current = await (await fetch('/__dev/version', { cache: 'no-store' })).text();
      if (version !== current) location.reload();
      version = current;
    } catch (_) { /* preview server temporarily unavailable */ }
  }, 1000);
})();
</script>`;

Bun.serve({
  hostname: "localhost",
  port,
  async fetch(request) {
    let pathname: string;
    try {
      pathname = decodeURIComponent(new URL(request.url).pathname);
    } catch {
      return new Response("Bad request", { status: 400 });
    }
    if (pathname === "/__dev/version") {
      return new Response(String(version), { headers: { "Cache-Control": "no-store" } });
    }
    if (pathname.split("/").some((part) => part.startsWith("."))) {
      return new Response("Not found", { status: 404 });
    }
    let path = resolve(root, "." + pathname);
    if (path !== root && !path.startsWith(root + sep)) {
      return new Response("Not found", { status: 404 });
    }
    try {
      if (statSync(path).isDirectory()) path = resolve(path, "index.html");
      const file = Bun.file(path);
      if (await file.exists()) {
        const response = new Response(file, { headers: { "Cache-Control": "no-store" } });
        if (file.type.startsWith("text/html")) {
          return new HTMLRewriter().on("body", {
            element: (element) => element.append(reloadScript(version), { html: true }),
          }).transform(response);
        }
        return response;
      }
    } catch {
      // Missing file or directory.
    }
    return new Response("Not found", { status: 404 });
  },
});

console.log(`Site preview: http://localhost:${port}/`);
