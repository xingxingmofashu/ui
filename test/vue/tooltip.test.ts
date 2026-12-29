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
              h(TooltipTrigger, null, {
                default: () => "Add to library",
              }),
              h(TooltipContent, { class: "content-class" }, {
                default: () => [
                  h(TooltipArrow, { "data-testid": "arrow" }),
                  "Add to library",
                  h(TooltipShortcut),
                ],
              }),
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
    expect(tooltip).toHaveClass("text-ui-ink", "content-class");
    expect(tooltip.querySelector('[data-ui-slot="glass"]')).toHaveClass(
      "ui-glass",
      "ui-glass-overlay",
    );
    expect(tooltip.querySelector('[data-ui-slot="overlay"]')).toHaveClass(
      "ui-glass-rim",
    );
    expect(tooltip.querySelector('[data-ui-slot="content"]')).toBeNull();
    const arrow = document.body.querySelector('[data-testid="arrow"]')!;
    expect(arrow).toHaveClass(
      "border-ui-glass-border",
      "bg-ui-glass-overlay-surface",
    );
    expect(trigger).toHaveAttribute("data-slot", "tooltip-trigger");
    expect(trigger).toHaveTextContent("Add to library");
    expect(trigger.querySelector('[data-ui-slot="glass"]')).toHaveClass(
      "ui-glass",
    );
    expect(tooltip).toHaveTextContent("Add to library");
    expect(findSlot(tooltip, "tooltip-shortcut")).toBeTruthy();
    expect(typeof createTooltipController).toBe("function");
  });
});
