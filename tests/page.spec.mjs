import { expect, test } from "@playwright/test";

const collectProblems = (page) => {
  const problems = [];
  page.on("console", (message) => message.type() === "error" && problems.push(message.text()));
  page.on("pageerror", (error) => problems.push(error.message));
  page.on("requestfailed", (request) => problems.push(`${request.url()} ${request.failure().errorText}`));
  return problems;
};

test("links to each profile in a new tab, in tab order", async ({ page }) => {
  const profiles = [
    ["GitHub", "https://github.com/will-molloy/"],
    ["LinkedIn", "https://linkedin.com/in/willmolloy/"],
    ["LeetCode", "https://leetcode.com/wilmol/"],
    ["Stack Overflow", "https://stackoverflow.com/users/6122976/wilmol/"],
  ];
  await page.goto("/");

  for (const [name, url] of profiles) {
    await page.keyboard.press("Tab");

    const link = page.getByRole("link", { name, exact: true });
    await expect(link).toBeFocused();
    await expect(link).toHaveAttribute("href", url);
    await expect(link).toHaveAttribute("target", "_blank");
    await expect(link).toHaveAttribute("rel", "noopener noreferrer");
  }
});

test("loads the inlined Lato font", async ({ page }) => {
  await page.goto("/");

  const fontStatus = await page.evaluate(async () => {
    await document.fonts.ready;
    return [...document.fonts].find((font) => font.family === "Lato")?.status;
  });
  expect(fontStatus).toBe("loaded");
});

test.describe("time of day", () => {
  test.use({ timezoneId: "UTC" });

  const hours = [
    [4, "night"],
    [5, "morning"],
    [9, "morning"],
    [10, "day"],
    [15, "day"],
    [16, "evening"],
    [17, "evening"],
    [18, "sunset"],
    [19, "sunset"],
    [20, "night"],
    [23, "night"],
  ];
  for (const [hour, timeOfDay] of hours) {
    test(`renders the ${timeOfDay} scenery at ${hour}:00`, async ({ page }) => {
      const problems = collectProblems(page);
      await page.clock.setFixedTime(`2026-01-01T${String(hour).padStart(2, "0")}:00:00Z`);
      await page.goto("/");
      await page.waitForLoadState("networkidle");

      await expect(page.locator(".background")).toHaveAttribute("data-time", timeOfDay);
      for (const grass of ["#grass-back", "#grass-mid", "#grass-front"]) {
        await expect(page.locator(grass)).toHaveAttribute("d", /^M/);
      }
      await expect(page.locator(".night-sky")).toBeVisible({ visible: timeOfDay === "night" });
      if (timeOfDay === "night") {
        await expect(page.locator("#stars")).toHaveAttribute("d", /^M/);
      }
      expect(problems).toEqual([]);
    });
  }
});

test("loads the Cloudflare RUM beacon", async ({ page }) => {
  const problems = collectProblems(page);
  const beacon = page.waitForResponse((response) => response.url().startsWith("https://static.cloudflareinsights.com/"));
  await page.goto("/");

  expect((await beacon).status()).toBe(200);
  expect(problems).toEqual([]);
});
