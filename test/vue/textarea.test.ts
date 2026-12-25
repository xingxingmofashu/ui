import { enableAutoUnmount, mount } from "@vue/test-utils";
import { afterEach, describe, expect, it } from "vitest";
import { defineComponent, h, nextTick, ref } from "vue";

import {
  Textarea,
  createInputController,
} from "@xingxingmofashu/ui/vue/textarea";

enableAutoUnmount(afterEach);

describe("v2 Vue Textarea", () => {
  it("renders a styled textarea and merges attrs", () => {
    const wrapper = mount(Textarea, {
      props: { size: "sm" },
      attrs: {
        "aria-label": "Message",
        placeholder: "Write a message",
        class: "consumer-class",
        style: "margin-top: 4px",
        rows: 4,
      },
      attachTo: document.body,
    });

    const root = wrapper.element as HTMLElement;
    expect(root.tagName).toBe("SPAN");
    expect(root.className).toContain("--ui-textarea-min-height:72px");
    expect(root.querySelector('[data-ui-slot="glass"]')).toHaveClass(
      "ui-glass",
      "ui-glass-highlight",
    );
    expect(root.querySelector('[data-ui-slot="overlay"]')).toHaveClass(
      "ui-glass-rim",
    );

    const textarea = wrapper.find("textarea").element as HTMLTextAreaElement;
    expect(textarea).toHaveAttribute("data-slot", "textarea");
    expect(textarea).toHaveClass("consumer-class");
    expect(textarea).toHaveAttribute("placeholder", "Write a message");
    expect(textarea).toHaveAttribute("rows", "4");
    expect(textarea).toHaveStyle({ marginTop: "4px" });
  });

  it("supports v-model state", async () => {
    const value = ref("hello");
    const Demo = defineComponent({
      setup() {
        return () =>
          h(Textarea, {
            "aria-label": "Message",
            modelValue: value.value,
            "onUpdate:modelValue": (next: string) => {
              value.value = next;
            },
          });
      },
    });

    const wrapper = mount(Demo, { attachTo: document.body });
    const textarea = wrapper.find("textarea");
    expect((textarea.element as HTMLTextAreaElement).value).toBe("hello");

    await textarea.setValue("hello!");
    await nextTick();

    expect((textarea.element as HTMLTextAreaElement).value).toBe("hello!");
    expect(value.value).toBe("hello!");
  });

  it("supports disabled, readOnly, decoration overrides, and default values", () => {
    const disabled = mount(Textarea, {
      props: {
        ui: { glass: "custom-glass", overlay: "custom-overlay" },
      },
      attrs: {
        "aria-label": "Disabled",
        defaultValue: "Draft",
        disabled: true,
      },
      attachTo: document.body,
    });
    const disabledRoot = disabled.element as HTMLElement;
    expect(disabledRoot.querySelector('[data-ui-slot="glass"]')).toHaveClass(
      "custom-glass",
    );
    expect(disabledRoot.querySelector('[data-ui-slot="overlay"]')).toHaveClass(
      "custom-overlay",
    );
    const disabledEl = disabled.find("textarea")
      .element as HTMLTextAreaElement;
    expect(disabledEl.value).toBe("Draft");
    expect(disabledEl).toBeDisabled();
    expect(disabledEl).toHaveAttribute("data-disabled");

    const readOnly = mount(Textarea, {
      attrs: {
        "aria-label": "Read only",
        defaultValue: "Fixed",
        readOnly: true,
      },
      attachTo: document.body,
    });
    const readOnlyEl = readOnly.find("textarea")
      .element as HTMLTextAreaElement;
    expect(readOnlyEl.value).toBe("Fixed");
    expect(readOnlyEl).toHaveAttribute("readonly");
    expect(readOnlyEl).toHaveAttribute("data-readonly");
  });

  it("supports controllers, autoResize, and default slot forwarding", async () => {
    const message = createInputController();

    const wrapper = mount(
      {
        render: () =>
          h(Textarea, {
            "aria-label": "Message",
            controller: message,
            autoResize: true,
          }),
      },
      { attachTo: document.body },
    );

    const textarea = wrapper.find("textarea");
    expect(textarea.attributes("data-slot")).toBe("textarea");
    expect(message.setValue("On my way!")).toBe(true);
    await nextTick();
    expect((textarea.element as HTMLTextAreaElement).value).toBe("On my way!");
  });
});
