import "../support/ui-sdk-dom";

import { enableAutoUnmount, flushPromises, mount } from "@vue/test-utils";
import { afterEach, describe, expect, it } from "vitest";
import { h, nextTick } from "vue";

import {
  Tooltip,
  TooltipArrow,
  TooltipContent,
  TooltipShortcut,
  TooltipTrigger,
  createTooltipController,
} from "@xingxingmofashu/ui/vue/tooltip";

enableAutoUnmount(afterEach);

function findSlot(root: ParentNode, slot: string) {
  return root.querySelector<HTMLElement>(`[data-slot="${slot}"]`);
}

describe("v2 Vue Tooltip", () => {
  it("renders styled trigger, content, arrow, and shortcut", async () => {
    mount(
      {
        render: () =>
          h(Tooltip, { defaultOpen: true, shortcut: "mod+k" }, {
            default: () => [
              h(
                TooltipTrigger,
                { size: "sm" },
                {
                  default: () => "Add to library",
                },
              ),
              h(
                TooltipContent,
                { class: "content-class" },
                {
                  default: () => [
                    h(TooltipArrow, { "data-testid": "arrow" }),
                    "Add to library",
                    h(TooltipShortcut),
                  ],
                },
              ),
            ],
          }),
      },
      { attachTo: document.body },
    );

    await nextTick();
    await flushPromises();

    const tooltip = document.body.querySelector<HTMLElement>(
      '[role="tooltip"]',
    )!;
    const trigger = document.body.querySelector<HTMLElement>(
      '[data-slot="tooltip-trigger"]',
    )!;

    expect(tooltip).toHaveAttribute("data-slot", "tooltip-content");
    expect(tooltip).toHaveClass(
      "rounded-full",
      "bg-ui-ink",
      "text-ui-surface",
      "content-class",
    );
    expect(tooltip.querySelector('[data-ui-slot="content"]')).toBeNull();
    expect(
      document.body.querySelector('[data-testid="arrow"]'),
    ).toHaveClass("rotate-45", "bg-ui-ink");
    expect(trigger).toHaveClass("rounded-full");
    expect(trigger.querySelector('[data-ui-slot="label"]')).toHaveTextContent(
      "Add to library",
    );
    expect(findSlot(tooltip, "tooltip-shortcut")).toBeTruthy();
    expect(typeof createTooltipController).toBe("function");
  });
});
