import { enableAutoUnmount, mount } from "@vue/test-utils";
import { afterEach, describe, expect, it } from "vitest";
import { defineComponent, h, nextTick, ref } from "vue";

import {
  Input,
  InputClear,
  InputGroup,
  createInputController,
} from "@xingxingmofashu/ui/vue/input";

enableAutoUnmount(afterEach);

describe("v2 Vue Input", () => {
  it("renders a styled input and merges attrs", () => {
    const wrapper = mount(Input, {
      props: { size: "sm" },
      attrs: {
        "aria-label": "Email",
        placeholder: "you@example.com",
        class: "consumer-class",
        style: "margin-top: 4px",
      },
      attachTo: document.body,
    });

    const root = wrapper.element as HTMLElement;
    expect(root.tagName).toBe("SPAN");
    expect(root.className).toContain("--ui-input-height:32px");
    expect(root.querySelector('[data-ui-slot="glass"]')).toHaveClass(
      "ui-glass",
      "ui-glass-highlight",
    );
    expect(root.querySelector('[data-ui-slot="overlay"]')).toHaveClass(
      "ui-glass-rim",
    );

    const input = wrapper.find("input").element as HTMLInputElement;
    expect(input).toHaveAttribute("data-slot", "input");
    expect(input).toHaveClass("consumer-class");
    expect(input).toHaveAttribute("placeholder", "you@example.com");
    expect(input).toHaveStyle({ marginTop: "4px" });
  });

  it("composes InputGroup and InputClear with v-model state", async () => {
    const value = ref("hello");
    const Demo = defineComponent({
      setup() {
        return () =>
          h(
            InputGroup,
            {
              size: "lg",
              class: "group-class",
              "data-testid": "group",
            },
            {
              default: () => [
                h("span", "https://"),
                h(Input, {
                  "aria-label": "Website",
                  modelValue: value.value,
                  "onUpdate:modelValue": (next: string) => {
                    value.value = next;
                  },
                }),
                h(
                  InputClear,
                  { "aria-label": "Clear website" },
                  { default: () => "x" },
                ),
              ],
            },
          );
      },
    });

    const wrapper = mount(Demo, { attachTo: document.body });
    const group = wrapper.find('[data-testid="group"]');
    expect(group.attributes("data-slot")).toBe("input-group");
    expect(group.classes()).toContain("group-class");
    expect(group.attributes("class")).toContain("--ui-input-height:40px");
    const glass = group.find('[data-ui-slot="glass"]');
    expect(glass.classes()).toContain("ui-glass");
    expect(glass.find('[data-ui-slot="overlay"]').classes()).toContain(
      "ui-glass-rim",
    );

    const input = wrapper.find("input");
    expect((input.element as HTMLInputElement).value).toBe("hello");

    await nextTick();
    const clear = wrapper.find("button");
    expect(clear.exists()).toBe(true);

    await clear.trigger("click");
    await nextTick();

    expect((input.element as HTMLInputElement).value).toBe("");
    expect(value.value).toBe("");
  });

  it("supports disabled state, default values, and decoration overrides", () => {
    const wrapper = mount(Input, {
      props: {
        ui: { glass: "custom-glass", overlay: "custom-overlay" },
      },
      attrs: {
        "aria-label": "Name",
        defaultValue: "Ada",
        disabled: true,
      },
      attachTo: document.body,
    });

    const root = wrapper.element as HTMLElement;
    expect(root.querySelector('[data-ui-slot="glass"]')).toHaveClass(
      "custom-glass",
    );
    expect(root.querySelector('[data-ui-slot="overlay"]')).toHaveClass(
      "custom-overlay",
    );

    const input = wrapper.find("input").element as HTMLInputElement;
    expect(input.value).toBe("Ada");
    expect(input).toBeDisabled();
    expect(input).toHaveAttribute("data-disabled");
  });

  it("exports createInputController", () => {
    expect(typeof createInputController).toBe("function");
  });
});
