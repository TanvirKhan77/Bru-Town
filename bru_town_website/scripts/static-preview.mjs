import { createReadStream, existsSync, statSync } from "node:fs";
import { createServer } from "node:http";
import path from "node:path";

const root = path.resolve(process.cwd(), "out");
const port = Number(process.argv[2] || 3000);

const contentTypes = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".ico": "image/x-icon",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".txt": "text/plain; charset=utf-8",
  ".webp": "image/webp",
  ".woff2": "font/woff2"
};

function resolveFile(urlPath) {
  const relativePath = path.normalize(urlPath.replace(/^\/+/, "").replace(/\//g, path.sep));

  if (relativePath.startsWith("..") || path.isAbsolute(relativePath)) {
    return null;
  }

  const basePath = path.join(root, relativePath);
  const candidates = urlPath.endsWith("/")
    ? [path.join(basePath, "index.html")]
    : [basePath, `${basePath}.html`, path.join(basePath, "index.html")];

  return (
    candidates.find((candidate) => {
      return candidate.startsWith(root) && existsSync(candidate) && statSync(candidate).isFile();
    }) || null
  );
}

createServer((request, response) => {
  const urlPath = decodeURIComponent(new URL(request.url || "/", "http://local").pathname);
  const file = resolveFile(urlPath);

  if (!file) {
    response.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    response.end("Not found");
    return;
  }

  response.writeHead(200, {
    "Content-Type": contentTypes[path.extname(file)] || "application/octet-stream"
  });
  createReadStream(file).pipe(response);
}).listen(port, "127.0.0.1", () => {
  console.log(`Static preview ready at http://127.0.0.1:${port}`);
});
