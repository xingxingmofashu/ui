import "../support/ui-sdk-dom";

import { enableAutoUnmount, flushPromises, mount } from "@vue/test-utils";
import { afterEach, describe, expect, it } from "vitest";
import { h, nextTick } from "vue";

import {
  AlertDialog,
  AlertDialogBackdrop,
  AlertDialogClose,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogTitle,
  AlertDialogTrigger,
  confirm,
  createAlertDialogController,
  createConfirm,
} from "@xingxingmofashu/ui/vue/alert-dialog";

enableAutoUnmount(afterEach);

function findSlot<T extends HTMLElement = HTMLElement>(
  root: ParentNode,
  slot: string,
) {
  return root.querySelector<T>(`[data-slot="${slot}"]`);
}

describe("v2 Vue AlertDialog", () => {
  it("renders styled parts and SDK alertdialog semantics", async () => {
    mount(
      {
        render: () =>
          h(AlertDialog, { defaultOpen: true }, {
            default: () => [
              h(AlertDialogBackdrop, { class: "backdrop-class" }),
              h(
                AlertDialogContent,
                { class: "content-class", ui: { glass: "glass-class" } },
                {
                  default: () => [
                    h(AlertDialogTitle, null, {
                      default: () => "Delete this project?",
                    }),
                    h(AlertDialogDescription, null, {
                      default: () => "This permanently deletes the project.",
                    }),
                    h(AlertDialogClose, null, { default: () => "Cancel" }),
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
      '[role="alertdialog"]',
    )!;
    const backdrop = findSlot(document.body, "alert-dialog-backdrop")!;
    const title = findSlot(dialog, "alert-dialog-title")!;
    const description = findSlot(dialog, "alert-dialog-description")!;
    const close = findSlot(dialog, "alert-dialog-close")!;

    expect(dialog).toHaveAttribute("data-slot", "alert-dialog-content");
    expect(dialog).toHaveClass("max-w-md", "content-class");
    expect(dialog.querySelector('[data-ui-slot="content"]')).toHaveClass("p-5");
    expect(dialog.querySelector('[data-ui-slot="glass"]')).toHaveClass(
      "ui-glass",
      "glass-class",
    );
    expect(dialog.querySelector('[data-ui-slot="overlay"]')).toHaveClass(
      "ui-glass-rim",
    );
    expect(dialog).toHaveAttribute("aria-labelledby", title.id);
    expect(dialog).toHaveAttribute("aria-describedby", description.id);
    expect(backdrop).toHaveClass("backdrop-class");
    expect(title).toHaveClass("font-semibold", "text-lg");
    expect(description).toHaveClass("opacity-85");
    expect(close).toHaveClass("rounded-full");
    expect(close.querySelector('[data-ui-slot="label"]')).toHaveTextContent(
      "Cancel",
    );
  });

  it("renders a trigger and exports confirm helpers", async () => {
    mount(
      {
        render: () =>
          h(AlertDialog, null, {
            default: () => [
              h(AlertDialogTrigger, null, { default: () => "Delete project" }),
              h(AlertDialogContent, null, {
                default: () => [
                  h(AlertDialogTitle, null, { default: () => "Confirm" }),
                  h(AlertDialogClose, null, { default: () => "Cancel" }),
                ],
              }),
            ],
          }),
      },
      { attachTo: document.body },
    );

    await nextTick();
    const trigger = document.body.querySelector<HTMLElement>(
      '[data-slot="alert-dialog-trigger"]',
    )!;
    expect(trigger).toHaveClass("rounded-full");
    expect(typeof confirm).toBe("function");
    expect(typeof createConfirm).toBe("function");
    expect(typeof createAlertDialogController).toBe("function");
  });
});
