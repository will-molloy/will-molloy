// Builds the page's Content-Security-Policy, allowing its inline script and style by hash.
import { createHash } from "node:crypto";

const hashes = (html, tag) =>
  [...html.matchAll(new RegExp(`<${tag}>([\\s\\S]*?)</${tag}>`, "g"))]
    .map(([, content]) => `'sha256-${createHash("sha256").update(content).digest("base64")}'`)
    .join(" ");

export const contentSecurityPolicy = (html) =>
  [
    "default-src 'none'",
    // Cloudflare RUM injects its beacon, which reports to /cdn-cgi/rum on both origins
    `script-src ${hashes(html, "script")} https://static.cloudflareinsights.com`,
    `style-src ${hashes(html, "style")}`,
    "img-src 'self'",
    "connect-src 'self' https://cloudflareinsights.com",
    "font-src data:",
    "base-uri 'none'",
    "form-action 'none'",
    "frame-ancestors 'none'",
  ].join("; ");
