import { expect, test, type Locator } from "@playwright/test";

import { openExample } from "./helpers";

async function centerX(locator: Locator) {
  const box = await locator.boundingBox();

  expect(box).not.toBeNull();

  return box ? box.x + box.width / 2 : 0;
}

test("switch thumb travels inward in RTL", async ({ page }) => {
  await openExample(page, "switch/basic");

  const preview = page.getByTestId("repl-preview");

  await preview.evaluate((element) => {
    element.setAttribute("dir", "rtl");
  });

  const switchElement = preview.getByRole("switch");
  const base = switchElement.locator('[data-slot="base"]');
  const thumb = switchElement.locator('[data-slot="thumb"]');

  expect(await centerX(thumb)).toBeLessThan(await centerX(base));

  await switchElement.click();
  await expect(switchElement).toHaveAttribute("aria-checked", "false");

  await expect
    .poll(async () => centerX(thumb))
    .toBeGreaterThan(await centerX(base));
});

test("select and menu popups stay inside the viewport in RTL", async ({
  page,
}) => {
  await openExample(page, "select/basic");
  await page.evaluate(() => {
    document.documentElement.dir = "rtl";
  });

  await page.getByRole("combobox", { name: "Fruit" }).click();

  const listbox = page.getByRole("listbox");

  await expect(listbox).toBeVisible();

  const viewport = page.viewportSize();
  const selectBox = await page
    .locator('[data-slot="popup"]:visible')
    .boundingBox();

  expect(selectBox).not.toBeNull();
  expect(viewport).not.toBeNull();

  if (selectBox && viewport) {
    expect(selectBox.x).toBeGreaterThanOrEqual(-1);
    expect(selectBox.x + selectBox.width).toBeLessThanOrEqual(
      viewport.width + 1,
    );
  }

  await page.keyboard.press("Escape");

  await openExample(page, "menu/basic");
  await page.evaluate(() => {
    document.documentElement.dir = "rtl";
  });

  await page.getByRole("button", { name: "Open menu" }).click();
  await expect(page.getByRole("menu")).toBeVisible();

  const menuBox = await page
    .locator('[data-slot="popup"]:visible')
    .boundingBox();

  expect(menuBox).not.toBeNull();

  if (menuBox && viewport) {
    expect(menuBox.x).toBeGreaterThanOrEqual(-1);
    expect(menuBox.x + menuBox.width).toBeLessThanOrEqual(viewport.width + 1);
  }
});
