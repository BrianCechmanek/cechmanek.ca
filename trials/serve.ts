// Theme trial server.
//   bun trials/serve.ts [stage] [port]     e.g. `bun trials/serve.ts main 3000`
// /            -> index of trials
// /N/...       -> trials/<stage>/NN-<slug>/...  (with a floating prev/next bar)
// anything else -> repo root (so /img/*, /brian/, /justin/, /paula/ work)
import { readdirSync, statSync } from "node:fs";
import { join, resolve, normalize } from "node:path";

const stage = process.argv[2] ?? "main";
const port = Number(process.argv[3] ?? 3000);
const ROOT = resolve(import.meta.dir, "..");
const STAGE_DIR = join(import.meta.dir, stage);

const trials = readdirSync(STAGE_DIR)
  .filter((d) => /^\d{2}-/.test(d) && statSync(join(STAGE_DIR, d)).isDirectory())
  .sort()
  .map((dir) => ({ n: parseInt(dir, 10), slug: dir.slice(3), dir: join(STAGE_DIR, dir) }));
const byN = new Map(trials.map((t) => [t.n, t]));

async function fileResponse(base: string, rel: string): Promise<Response | null> {
  let p = normalize(join(base, decodeURIComponent(rel)));
  if (!p.startsWith(base)) return null;
  try {
    if (statSync(p).isDirectory()) p = join(p, "index.html");
  } catch {
    return null;
  }
  const f = Bun.file(p);
  return (await f.exists()) ? new Response(f) : null;
}

function trialBar(n: number) {
  const i = trials.findIndex((x) => x.n === n);
  const t = trials[i]!, p = trials[i - 1], q = trials[i + 1];
  const prev = p ? `<a href="/${p.n}/">&larr; ${p.n}</a>` : `<span></span>`;
  const next = q ? `<a href="/${q.n}/">${q.n} &rarr;</a>` : `<span></span>`;
  return `<div id="__trialbar" style="position:fixed;right:12px;bottom:12px;z-index:2147483647;display:flex;gap:14px;align-items:center;padding:6px 14px;border-radius:999px;background:rgba(0,0,0,.78);color:#fff;font:13px/1.4 system-ui,sans-serif;box-shadow:0 2px 10px rgba(0,0,0,.3)">
${prev}<a href="/" title="all trials">#${n} ${t.slug}</a>${next}
<button onclick="this.parentNode.remove()" style="all:unset;cursor:pointer;opacity:.6" title="hide">&times;</button>
<style>#__trialbar,#__trialbar *{text-transform:none!important;letter-spacing:normal!important;font:13px/1.4 system-ui,sans-serif!important;border:0!important}#__trialbar a{color:#fff!important;text-decoration:none}#__trialbar a:hover{text-decoration:underline}</style></div>`;
}

function indexPage() {
  const items = trials.map((t) => `<li><a href="/${t.n}/">${t.n}. ${t.slug}</a></li>`).join("\n");
  return new Response(
    `<!doctype html><meta charset="utf-8"><title>Theme trials: ${stage}</title>
<style>body{font:16px/1.6 system-ui,sans-serif;max-width:640px;margin:3rem auto;padding:0 1rem}a{color:#1d6fa5}</style>
<h1>Theme trials: ${stage}</h1><ol style="list-style:none;padding:0">${items}</ol>`,
    { headers: { "content-type": "text/html; charset=utf-8" } },
  );
}

Bun.serve({
  port,
  async fetch(req) {
    const url = new URL(req.url);
    if (url.pathname === "/") return indexPage();

    const m = url.pathname.match(/^\/(\d+)(\/.*)?$/);
    if (m && byN.has(Number(m[1]))) {
      const n = Number(m[1]);
      if (!m[2]) return Response.redirect(`/${n}/`, 301);
      const res = await fileResponse(byN.get(n)!.dir, m[2]);
      if (!res) return new Response("Not found", { status: 404 });
      if (res.headers.get("content-type")?.startsWith("text/html")) {
        return new HTMLRewriter()
          .on("body", { element: (el) => void el.append(trialBar(n), { html: true }) })
          .transform(res);
      }
      return res;
    }

    return (await fileResponse(ROOT, url.pathname)) ?? new Response("Not found", { status: 404 });
  },
});

console.log(`Trials (${stage}): http://localhost:${port}/  (${trials.length} themes)`);
