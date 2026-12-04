// Writes the Playwright results as a table to the GitHub Actions job summary.
import { appendFileSync, readFileSync } from "node:fs";

const statusIcons = { expected: "✅", unexpected: "❌", flaky: "⚠️", skipped: "⏭️" };

const report = JSON.parse(readFileSync(new URL("results.json", import.meta.url), "utf8"));

const rows = [];
const collect = (suite, titles) => {
  for (const spec of suite.specs ?? []) {
    for (const test of spec.tests) {
      const duration = test.results.reduce((total, result) => total + result.duration, 0);
      rows.push([statusIcons[test.status], test.projectName, [...titles, spec.title].join(" › "), `${(duration / 1000).toFixed(1)}s`]);
    }
  }
  for (const child of suite.suites ?? []) {
    collect(child, [...titles, child.title]);
  }
};
for (const file of report.suites) {
  collect(file, []);
}

const { expected, unexpected, flaky, skipped } = report.stats;
const summary = [
  `### Playwright: ${expected} passed, ${unexpected} failed, ${flaky} flaky, ${skipped} skipped`,
  "",
  "| | Project | Test | Duration |",
  "|---|---|---|---|",
  ...rows.map((row) => `| ${row.join(" | ")} |`),
  "",
].join("\n");

appendFileSync(process.env.GITHUB_STEP_SUMMARY, summary);
