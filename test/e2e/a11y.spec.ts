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

type Theme = "light" | "dark";

type OpenAction = (page: Page) => Promise<void>;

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
  "form/basic": async (page) => {
    await page.getByRole("button", { name: "Submit" }).click();
    await expect(
      page.getByText("The example domain is not allowed."),
    ).toBeVisible();
  },
};

const contrastStyles = `
  /* Monaco lays out an oversized scroll surface that overlaps the preview
     in axe's rect stack, producing false background colors. */
  .monaco-editor {
    visibility: hidden !important;
  }

  .pg-stage,
  body,
  html {
    background: #fff !important;
    background-image: none !important;
  }

  html.dark,
  html.dark body,
  html.dark .pg-stage {
    background: #0a0a0a !important;
  }
`;

async function setTheme(page: Page, theme: Theme) {
  await page.evaluate((next) => {
    const root = document.documentElement;

    root.classList.toggle("dark", next === "dark");
    root.classList.toggle("light", next === "light");
    root.dataset.theme = next;
    root.style.colorScheme = next;
  }, theme);
}

async function audit(
  page: Page,
  options: { contrast: boolean },
): Promise<AxeViolation[]> {
  return page.evaluate(async (contrast) => {
    const axe = (
      window as unknown as {
        axe: {
          run: (
            context: Document | { include: Element[] },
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

    let context: Document | { include: Element[] } = document;

    if (contrast) {
      const nodes = [
        document.querySelector('[data-testid="repl-preview"]'),
        ...document.querySelectorAll(
          '[data-slot="popup"], [data-slot="viewport"]',
        ),
      ].filter((node): node is Element => node !== null);

      context = { include: nodes };
    }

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
  }, options.contrast);
}

async function checkExample(
  page: Page,
  example: string,
  open?: OpenAction,
) {
  await page.goto("/");
  await page.getByLabel("Example").selectOption(example);
  await expect(page.getByTestId("repl-preview")).toContainText("Live");
  await expect(
    page.getByRole("textbox", { name: "Code editor" }),
  ).toBeAttached();
  await expect(page.getByText(/^\d+ ms$/, { exact: true })).toBeVisible();

  if (open) {
    await open(page);
  }

  await page.addScriptTag({ path: axePath });
  await page.addStyleTag({ content: contrastStyles });
  // Let entry transitions and data-starting-style settle before auditing.
  await page.waitForTimeout(300);

  for (const theme of ["light", "dark"] as const) {
    if (theme === "dark") {
      await setTheme(page, "dark");
      await page.waitForTimeout(300);
    }

    const violations = await audit(page, { contrast: false });

    expect(
      violations,
      `${example} (${theme}) has WCAG A/AA violations`,
    ).toEqual([]);

    const contrastViolations = await audit(page, { contrast: true });

    expect(
      contrastViolations,
      `${example} (${theme}) has text contrast violations`,
    ).toEqual([]);
  }
}

const examples = [
  "accordion/basic",
  "alert-dialog/basic",
  "button/basic",
  "card/basic",
  "checkbox/basic",
  "checkbox-group/basic",
  "collapsible/basic",
  "combobox/basic",
  "dialog/basic",
  "drawer/basic",
  "field/basic",
  "fieldset/basic",
  "form/basic",
  "input/basic",
  "menu/basic",
  "number-field/basic",
  "otp-field/basic",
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
  test(`${example} has no WCAG A/AA or contrast violations in light and dark themes`, async ({
    page,
    browserName,
  }) => {
    test.skip(browserName !== "chromium", "axe-core audit runs on chromium");

    await checkExample(page, example, openOverlays[example]);
  });
}
