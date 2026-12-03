// Adds a Content-Security-Policy to site/_headers that allows the page's inline script and style by hash.
import { createHash } from "node:crypto";
import { appendFileSync, readFileSync } from "node:fs";

const html = readFileSync("site/index.html", "utf8");

const hashes = (tag) =>
  [...html.matchAll(new RegExp(`<${tag}>([\\s\\S]*?)</${tag}>`, "g"))]
    .map(([, content]) => `'sha256-${createHash("sha256").update(content).digest("base64")}'`)
    .join(" ");

const policy = [
  "default-src 'none'",
  // Cloudflare RUM injects its beacon, which reports to /cdn-cgi/rum
  `script-src ${hashes("script")} https://static.cloudflareinsights.com`,
  `style-src ${hashes("style")}`,
  "img-src 'self'",
  "connect-src 'self'",
  "font-src data:",
  "base-uri 'none'",
  "form-action 'none'",
  "frame-ancestors 'none'",
].join("; ");

appendFileSync("site/_headers", `  Content-Security-Policy: ${policy}\n`);
console.log(policy);
