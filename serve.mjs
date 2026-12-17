// Server tĩnh để chạy thử site trên máy: node serve.mjs [port]
// Phục vụ thư mục public/, trả 404.html khi không tìm thấy file.
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, join, normalize, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(fileURLToPath(new URL("./public", import.meta.url)));
const PORT = Number(process.argv[2] || process.env.PORT || 5173);
const TYPES = {
  ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8", ".mjs": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8", ".svg": "image/svg+xml",
  ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".gif": "image/gif",
  ".webp": "image/webp", ".ico": "image/x-icon", ".woff2": "font/woff2", ".txt": "text/plain; charset=utf-8",
};

async function findFile(urlPath) {
  let path;
  try { path = decodeURIComponent(urlPath.split("?")[0]); } catch { return null; }
  const file = normalize(join(ROOT, path));
  if (file !== ROOT && !file.startsWith(ROOT + sep)) return null; // chặn ../
  try {
    const s = await stat(file);
    if (s.isFile()) return file;
    if (s.isDirectory()) {
      const index = join(file, "index.html");
      if ((await stat(index)).isFile()) return path.endsWith("/") ? index : { redirect: path + "/" };
    }
  } catch {}
  return null;
}

createServer(async (req, res) => {
  const file = await findFile(req.url || "/");
  if (file && file.redirect) { // giống Cloudflare Pages: /thu-muc -> /thu-muc/
    res.writeHead(308, { Location: file.redirect }).end();
    return console.log(308, req.method, req.url);
  }
  const status = file ? 200 : 404;
  const target = file || join(ROOT, "404.html");
  try {
    const body = await readFile(target);
    res.writeHead(status, { "Content-Type": TYPES[extname(target).toLowerCase()] || "application/octet-stream", "Cache-Control": "no-cache" });
    res.end(req.method === "HEAD" ? undefined : body);
  } catch {
    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" }).end("404");
  }
  console.log(status, req.method, req.url);
}).listen(PORT, () => console.log(`Dat's Sandbox: http://localhost:${PORT}`));
