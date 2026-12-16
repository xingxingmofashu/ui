import { createRequire } from "node:module";

import { expect, test, type Page } from "@playwright/test";

const require = createRequire(import.meta.url);
const axePath = require.resolve("axe-core/axe.min.js");

type AxeViolation = {
  id: string;
  impact: string | null;
  help: string;
  nodes: string[];
};

type OpenAction = (page: Page) => Promise<void>;

type CheckOptions = {
  theme?: "light" | "dark";
  contrast?: boolean;
};

const openOverlays: Record<string, OpenAction> = {
  "alert-dialog/basic": async (page) => {
    await page.getByRole("button", { name: "Delete project" }).click();
    await expect(page.getByRole("alertdialog")).toBeVisible();
  },
  "dialog/basic": async (page) => {
    await page.getByRole("button", { name: "Open settings" }).click();
    await expect(page.getByRole("dialog")).toBeVisible();
  },
  "drawer/basic": async (page) => {
    await page.getByRole("button", { name: "Open settings" }).click();
    await expect(page.locator('[data-slot="popup"]:visible')).toBeVisible();
  },
  "menu/basic": async (page) => {
    await page.getByRole("button", { name: "Open menu" }).click();
    await expect(page.getByRole("menu")).toBeVisible();
  },
  "popover/basic": async (page) => {
    await page.getByRole("button", { name: "Open settings" }).click();
    await expect(page.locator('[data-slot="popup"]:visible')).toBeVisible();
  },
  "select/basic": async (page) => {
    await page.getByRole("combobox", { name: "Fruit" }).click();
    await expect(page.getByRole("listbox")).toBeVisible();
  },
  "select/groups": async (page) => {
    await page.getByRole("combobox", { name: "Produce" }).click();
    await expect(page.getByRole("listbox")).toBeVisible();
  },
  "form/basic": async (page) => {
    await page.getByRole("button", { name: "Submit" }).click();
    await expect(page.getByText("The example domain is not allowed.")).toBeVisible();
  },
  "toast/basic": async (page) => {
    await page.getByRole("button", { name: "Show notification" }).click();
    await expect(
      page.getByRole("heading", { name: "Changes saved" }),
    ).toBeVisible();
  },
  "tooltip/basic": async (page) => {
    await page.getByRole("button", { name: "Save" }).hover();
    await expect(
      page.getByText("Save changes", { exact: true }),
    ).toBeVisible();
  },
};

async function checkExample(
  page: Page,
  example: string,
  open?: OpenAction,
  options: CheckOptions = {},
) {
  await page.goto("/");
  await page.getByLabel("Example").selectOption(example);
  await expect(page.getByTestId("repl-preview")).toContainText("Live");
  await expect(
    page.getByRole("textbox", { name: "Code editor" }),
  ).toBeVisible();
  await expect(page.getByText(/^\d+ ms$/, { exact: true })).toBeVisible();

  if (options.theme === "dark") {
    await page.getByRole("button", { name: "Dark" }).click();
    await expect(page.locator("html")).toHaveClass(/dark/);
  }

  if (options.contrast) {
    // Flatten the stage background so axe can compute text contrast
    // deterministically instead of skipping translucent glass over artwork.
    await page.addStyleTag({
      content:
        ".pg-stage, body, html { background: #fff !important; background-image: none !important; }",
    });
  }

  if (open) {
    await open(page);
  }

  await page.addScriptTag({ path: axePath });

  const contrastEnabled = Boolean(options.contrast);
  const violations = await page.evaluate(
    async (contrast): Promise<AxeViolation[]> => {
      const axe = (
        window as unknown as {
          axe: {
            run: (
              context: Document | Element,
              options: Record<string, unknown>,
            ) => Promise<{
              violations: Array<{
                id: string;
                impact: string | null;
                help: string;
                nodes: Array<{
                  target: unknown[];
                  failureSummary?: string;
                }>;
              }>;
            }>;
          };
        }
      ).axe;
      const context = contrast
        ? (document.querySelector('[data-testid="repl-preview"]') ?? document)
        : document;
      const result = await axe.run(context, {
        runOnly: {
          type: "tag",
          values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"],
        },
        rules: {
          "color-contrast": { enabled: contrast },
        },
      });

      return result.violations.map((violation) => ({
        id: violation.id,
        impact: violation.impact,
        help: violation.help,
        nodes: violation.nodes.map((node) =>
          node.failureSummary
            ? `${node.target.join(" ")} — ${node.failureSummary}`
            : node.target.join(" "),
        ),
      }));
    },
    contrastEnabled,
  );

  expect(violations, `${example} has accessibility violations`).toEqual([]);
}

const examples = [
  "accordion/basic",
  "alert-dialog/basic",
  "button/basic",
  "card/basic",
  "checkbox/basic",
  "checkbox-group/basic",
  "collapsible/basic",
  "dialog/basic",
  "drawer/basic",
  "field/basic",
  "fieldset/basic",
  "form/basic",
  "input/basic",
  "menu/basic",
  "popover/basic",
  "progress/basic",
  "radio-group/basic",
  "scroll-area/basic",
  "select/basic",
  "slider/basic",
  "switch/basic",
  "tabs/basic",
  "toast/basic",
  "toggle/basic",
  "toggle-group/basic",
  "toolbar/basic",
  "tooltip/basic",
];

for (const example of examples) {
  test(`${example} has no WCAG A/AA violations`, async ({
    page,
    browserName,
  }) => {
    test.skip(browserName !== "chromium", "axe-core audit runs on chromium");

    await checkExample(page, example, openOverlays[example]);
  });
}

const darkExamples = [
  "button/basic",
  "card/basic",
  "field/basic",
  "form/basic",
  "select/basic",
  "switch/basic",
];

for (const example of darkExamples) {
  test(`${example} has no WCAG A/AA violations in dark theme`, async ({
    page,
    browserName,
  }) => {
    test.skip(browserName !== "chromium", "axe-core audit runs on chromium");

    await checkExample(page, example, openOverlays[example], {
      theme: "dark",
    });
  });
}

const contrastExamples = [
  "button/basic",
  "card/basic",
  "field/basic",
  "switch/basic",
];

for (const example of contrastExamples) {
  test(`${example} has sufficient text contrast on a flat background`, async ({
    page,
    browserName,
  }) => {
    test.skip(browserName !== "chromium", "axe-core audit runs on chromium");

    await checkExample(page, example, openOverlays[example], {
      contrast: true,
    });
  });
}
