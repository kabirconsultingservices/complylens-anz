import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, resolve, sep } from "node:path";

// Fix #5 (path traversal): use resolve() for both root and requested paths so
// normalisation is consistent on all platforms, including Windows.
const root = resolve(process.cwd());
const rootPrefix = root + sep; // e.g. "/home/user/app/" or "C:\Users\app\"
const port = Number.parseInt(process.env.PORT || "4173", 10);

const types = new Map([
  [".html", "text/html; charset=utf-8"],
  [".css", "text/css; charset=utf-8"],
  [".js", "text/javascript; charset=utf-8"],
  [".mjs", "text/javascript; charset=utf-8"],
  [".json", "application/json; charset=utf-8"],
  [".webmanifest", "application/manifest+json; charset=utf-8"],
  [".svg", "image/svg+xml; charset=utf-8"]
]);

createServer(async (req, res) => {
  try {
    const url = new URL(req.url || "/", `http://${req.headers.host || "localhost"}`);
    const pathname = url.pathname === "/" ? "/index.html" : decodeURIComponent(url.pathname);

    // Strip the leading slash then resolve to an absolute path. The resolved
    // path must either equal root exactly (shouldn't happen for files) or start
    // with root + platform separator — this blocks all ../ traversal attempts.
    const filePath = resolve(root, pathname.replace(/^\/+/, ""));
    if (filePath !== root && !filePath.startsWith(rootPrefix)) {
      res.writeHead(403);
      res.end("Forbidden");
      return;
    }

    const body = await readFile(filePath);
    res.writeHead(200, {
      "content-type": types.get(extname(filePath)) || "application/octet-stream",
      "cache-control": "no-store"
    });
    res.end(body);
  } catch {
    res.writeHead(404, { "content-type": "text/plain; charset=utf-8" });
    res.end("Not found");
  }
}).listen(port, () => {
  console.log(`ComplyLens ANZ running at http://localhost:${port}`);
});
