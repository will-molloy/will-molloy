import { readFileSync } from "node:fs";
import { expect, test } from "@playwright/test";
import { contentSecurityPolicy } from "../.github/scripts/content-security-policy.mjs";
import { production } from "./production.mjs";

const pageSizeBudget = 32 * 1024;

const securityHeaders = Object.fromEntries(
  readFileSync(new URL("../site/_headers", import.meta.url), "utf8")
    .split("\n")
    .filter((line) => line.startsWith("  "))
    .map((line) => {
      const [name, value] = line.trim().split(/: (.*)/s);
      return [name.toLowerCase(), value];
    }),
);

test("serves the headers from site/_headers", async ({ request }) => {
  const headers = (await request.get("/")).headers();

  for (const [name, value] of Object.entries(securityHeaders)) {
    expect.soft(headers[name], name).toBe(value);
  }
});

test("serves a Content-Security-Policy matching the page", async ({ request }) => {
  const response = await request.get("/");

  expect(response.headers()["content-security-policy"]).toBe(contentSecurityPolicy(await response.text()));
});

test("keeps the page under its size budget", async ({ request }) => {
  const response = await request.get("/");

  expect((await response.body()).length).toBeLessThan(pageSizeBudget);
});

for (const url of ["http://willmolloy.com/", "https://www.willmolloy.com/"]) {
  test(`redirects ${url}`, async ({ request }) => {
    const response = await request.get(url, { maxRedirects: 0 });

    expect(response.status()).toBe(301);
    expect(response.headers().location).toBe(`${production}/`);
  });
}
