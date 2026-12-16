import { expect, type Page } from "@playwright/test";

async function openExample(page: Page, example: string) {
  await page.goto("/");
  await page.getByLabel("Example").selectOption(example);
  await expect(page.getByTestId("repl-preview")).toContainText("Live");
  await expect(
    page.getByRole("textbox", { name: "Code editor" }),
  ).toBeAttached();
  await expect(page.getByText(/^\d+ ms$/, { exact: true })).toBeVisible();
}

export { openExample };
