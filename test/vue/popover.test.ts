import "../support/ui-sdk-dom";

import { enableAutoUnmount, flushPromises, mount } from "@vue/test-utils";
import { afterEach, describe, expect, it } from "vitest";
import { h, nextTick } from "vue";

import {
  Popover,
  PopoverArrow,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
  createPopoverController,
} from "@xingxingmofashu/ui/vue/popover";

enableAutoUnmount(afterEach);

function findSlot<T extends HTMLElement = HTMLElement>(
  root: ParentNode,
  slot: string,
) {
  return root.querySelector<T>(`[data-slot="${slot}"]`);
}

describe("v2 Vue Popover", () => {
  it("renders styled popover parts", async () => {
    mount(
      {
        render: () =>
          h(Popover, { defaultOpen: true }, {
            default: () => [
              h(PopoverTrigger, null, { default: () => "Share" }),
              h(
                PopoverContent,
                { class: "content-class", ui: { glass: "glass-class" } },
                {
                  default: () => [
                    h(PopoverArrow, { "data-testid": "arrow" }),
                    h(PopoverTitle, null, {
                      default: () => "Share this document",
                    }),
                    h(PopoverDescription, null, {
                      default: () => "Anyone with the link can view it.",
                    }),
                    h(PopoverClose, null, { default: () => "Done" }),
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

    const dialog = document.body.querySelector<HTMLElement>(
      '[role="dialog"]',
    )!;
    const title = findSlot(dialog, "popover-title")!;
    const description = findSlot(dialog, "popover-description")!;
    const close = findSlot(dialog, "popover-close")!;

    expect(dialog).toHaveAttribute("data-slot", "popover-content");
    expect(dialog).toHaveClass("rounded-[1.25rem]", "content-class");
    expect(dialog.querySelector('[data-ui-slot="glass"]')).toHaveClass(
      "ui-glass",
      "glass-class",
    );
    expect(dialog.querySelector('[data-ui-slot="overlay"]')).toHaveClass(
      "ui-glass-rim",
    );
    expect(dialog.querySelector('[data-ui-slot="content"]')).toHaveClass("p-4");
    expect(dialog).toHaveAttribute("aria-labelledby", title.id);
    expect(dialog).toHaveAttribute("aria-describedby", description.id);
    expect(title).toHaveClass("font-semibold", "text-base");
    expect(description).toHaveClass("opacity-85");
    expect(
      document.body.querySelector('[data-testid="arrow"]'),
    ).toHaveClass("rotate-45");
    expect(close).toHaveClass("rounded-full");
    expect(close.querySelector('[data-ui-slot="label"]')).toHaveTextContent(
      "Done",
    );
    expect(typeof createPopoverController).toBe("function");
  });
});
