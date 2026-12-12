import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

// Same floor as the InfraLens suite: fail on serious/critical axe violations
// only. Covers the home page and the editorial and project pages; the tool
// pages have their own specs.
const SEVERE_IMPACTS = ["serious", "critical"];

for (const path of [
  "/",
  "/articles",
  "/articles/combien-coute-un-site-web",
  "/about",
  "/projects",
  "/privacy",
]) {
  test(`${path} has no serious/critical axe violations`, async ({ page }) => {
    await page.goto(path);

    // Entrance animations fade content in (staggered, so some elements sit at
    // opacity 0 for a while before they start). axe computes contrast on the
    // rendered colors, so wait until every animated element that holds text
    // is fully opaque.
    await expect
      .poll(
        () =>
          page.evaluate(() =>
            [...document.querySelectorAll<HTMLElement>("[style*='opacity']")]
              .filter((el) => el.textContent?.trim())
              .every((el) => Number(getComputedStyle(el).opacity) === 1),
          ),
        { timeout: 15_000 },
      )
      .toBe(true);

    const results = await new AxeBuilder({ page }).analyze();
    const severe = results.violations.filter((v) =>
      SEVERE_IMPACTS.includes(v.impact ?? ""),
    );

    expect(
      severe,
      severe
        .map((v) => `${v.id}: ${v.description} (${v.nodes.length} node(s))`)
        .join("\n"),
    ).toEqual([]);
  });
}
