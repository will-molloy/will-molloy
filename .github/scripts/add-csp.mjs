// Adds the Content-Security-Policy to site/_headers.
import { appendFileSync, readFileSync } from "node:fs";
import { contentSecurityPolicy } from "./content-security-policy.mjs";

const policy = contentSecurityPolicy(readFileSync("site/index.html", "utf8"));

appendFileSync("site/_headers", `  Content-Security-Policy: ${policy}\n`);
console.log(policy);
