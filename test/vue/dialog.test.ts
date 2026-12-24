import "../support/ui-sdk-dom";

import { enableAutoUnmount, flushPromises, mount } from "@vue/test-utils";
import { afterEach, describe, expect, it } from "vitest";
import { h, nextTick } from "vue";

import {
  Dialog,
  DialogBackdrop,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
  DialogViewport,
} from "@xingxingmofashu/ui-vue/dialog";
import { Button } from "@xingxingmofashu/ui-vue/button";

enableAutoUnmount(afterEach);

function findSlot(root: ParentNode, slot: string) {
  return root.querySelector<HTMLElement>(`[data-slot="${slot}"]`);
}

describe("v2 Vue Dialog", () => {
  it("renders styled parts and SDK dialog semantics", async () => {
    const wrapper = mount(
      {
        render: () =>
          h(Dialog, { defaultOpen: true }, {
            default: () => [
              h(DialogBackdrop, { class: "backdrop-class" }),
              h(DialogViewport, { class: "viewport-class" }, {
                default: () =>
                  h(
                    DialogContent,
                    { class: "content-class", ui: { glass: "glass-class" } },
                    {
                      default: () => [
                        h(DialogTitle, null, { default: () => "Edit profile" }),
                        h(DialogDescription, null, {
                          default: () => "Update your public details.",
                        }),
                        h(DialogClose, null, { default: () => "Done" }),
                      ],
                    },
                  ),
              }),
            ],
          }),
      },
      { attachTo: document.body },
    );

    await nextTick();
    await flushPromises();

    const dialog = document.body.querySelector<HTMLElement>('[role="dialog"]');
    expect(dialog).toBeTruthy();
    const backdrop = findSlot(document.body, "dialog-backdrop")!;
    const viewport = findSlot(document.body, "dialog-viewport")!;
    const title = findSlot(dialog!, "dialog-title")!;
    const description = findSlot(dialog!, "dialog-description")!;
    const close = dialog!.querySelector<HTMLElement>('[data-slot="dialog-close"]')!;

    expect(dialog).toHaveClass("max-w-md", "content-class");
    expect(dialog!.querySelector('[data-ui-slot="content"]')).toHaveClass("p-5");
    expect(dialog).toHaveAttribute("aria-labelledby", title.id);
    expect(dialog).toHaveAttribute("aria-describedby", description.id);
    expect(dialog!.querySelector('[data-ui-slot="glass"]')).toHaveClass(
      "ui-glass",
      "glass-class",
    );
    expect(dialog!.querySelector('[data-ui-slot="overlay"]')).toHaveClass(
      "ui-glass-rim",
    );
    expect(backdrop).toHaveClass("backdrop-class");
    expect(viewport).toContainElement(dialog!);
    expect(viewport).toHaveClass("viewport-class");
    expect(title).toHaveClass("font-semibold", "text-lg");
    expect(description).toHaveClass("opacity-85");
    expect(close).toHaveClass("rounded-full");
    expect(close.querySelector('[data-ui-slot="label"]')).toHaveTextContent(
      "Done",
    );

    wrapper.unmount();
  });

  it("renders a custom Button trigger once with its label", async () => {
    const wrapper = mount(
      {
        render: () =>
          h(Dialog, null, {
            default: () => [
              h(DialogTrigger, null, {
                render: ({ props }: { props: Record<string, unknown> }) =>
                  h(Button, props, { default: () => "Open dialog" }),
              }),
              h(DialogBackdrop),
              h(DialogContent, null, {
                default: () => [
                  h(DialogTitle, null, { default: () => "Custom trigger" }),
                ],
              }),
            ],
          }),
      },
      { attachTo: document.body },
    );

    await nextTick();
    const trigger = wrapper.get("button");
    expect(trigger.attributes("data-slot")).toBe("button");
    expect(trigger.findAll('[data-ui-slot="base"]')).toHaveLength(1);
    expect(trigger.text()).toBe("Open dialog");

    await trigger.trigger("click");
    await nextTick();
    await flushPromises();
    expect(document.body.querySelector('[role="dialog"]')).toBeTruthy();
    wrapper.unmount();
  });

  it("opens from a trigger and closes from close", async () => {
    const wrapper = mount(
      {
        render: () =>
          h(Dialog, null, {
            default: () => [
              h(DialogTrigger, null, { default: () => "Open" }),
              h(DialogBackdrop),
              h(DialogContent, null, {
                default: () => [
                  h(DialogTitle, null, { default: () => "Details" }),
                  h(DialogClose, null, { default: () => "Close" }),
                ],
              }),
            ],
          }),
      },
      { attachTo: document.body },
    );

    await nextTick();
    await wrapper.get("button").trigger("click");
    await nextTick();
    await flushPromises();

    expect(document.body.querySelector('[role="dialog"]')).toBeTruthy();

    const close = document.body.querySelector<HTMLElement>(
      '[role="dialog"] [data-slot="dialog-close"]',
    )!;
    close.click();
    await nextTick();
    await flushPromises();

    expect(document.body.querySelector('[role="dialog"]')).toBeNull();
    wrapper.unmount();
  });
});
