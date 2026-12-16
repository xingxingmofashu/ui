import { expect, test } from "@playwright/test";

import { openExample } from "./helpers";

test("reduced motion disables button transitions", async ({ page }) => {
  await openExample(page, "button/basic");

  const base = page
    .getByTestId("repl-preview")
    .locator('[data-slot="base"]')
    .first();

  const readTransition = () =>
    base.evaluate((element) => {
      const style = getComputedStyle(element);

      return {
        duration: style.transitionDuration,
        property: style.transitionProperty,
      };
    });

  const reduced = await readTransition();

  expect(
    reduced.property === "none" ||
      reduced.duration.split(",").every((value) => parseFloat(value) === 0),
  ).toBe(true);

  await page.emulateMedia({ reducedMotion: "no-preference" });

  const normal = await readTransition();

  expect(normal.property).not.toBe("none");
  expect(
    normal.duration
      .split(",")
      .some((value) => parseFloat(value) > 0),
  ).toBe(true);
});

test("reduced transparency falls back to opaque glass", async ({
  page,
  context,
  browserName,
}) => {
  test.skip(
    browserName !== "chromium",
    "CDP media feature emulation is Chromium-only",
  );

  await openExample(page, "button/basic");

  const glass = page
    .getByTestId("repl-preview")
    .locator('[data-slot="glass"]')
    .first();

  const readGlass = () =>
    glass.evaluate((element) => {
      const style = getComputedStyle(element);

      return {
        backdropFilter: style.backdropFilter,
        backgroundColor: style.backgroundColor,
        filter: style.filter,
      };
    });

  expect((await readGlass()).backdropFilter).toContain("blur");

  const cdp = await context.newCDPSession(page);

  await cdp.send("Emulation.setEmulatedMedia", {
    features: [{ name: "prefers-reduced-transparency", value: "reduce" }],
  });

  await expect
    .poll(() =>
      page.evaluate(() =>
        matchMedia("(prefers-reduced-transparency: reduce)").matches,
      ),
    )
    .toBe(true);

  const reduced = await readGlass();

  expect(reduced.backdropFilter).toBe("none");
  expect(reduced.backgroundColor).toBe("rgb(255, 255, 255)");
  expect(reduced.filter).toBe("none");

  await cdp.detach();
});
