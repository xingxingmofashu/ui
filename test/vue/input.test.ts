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
    });

    const input = wrapper.element as HTMLInputElement;
    expect(input.tagName).toBe("INPUT");
    expect(input).toHaveAttribute("data-slot", "input");
    expect(input).toHaveClass("ui-glass", "consumer-class");
    expect(input.className).toContain("--ui-input-height:32px");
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
    expect(group.classes()).toContain("ui-glass");
    expect(group.classes()).toContain("group-class");
    expect(group.attributes("class")).toContain("--ui-input-height:40px");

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

  it("supports disabled state and default values", () => {
    const wrapper = mount(Input, {
      attrs: {
        "aria-label": "Name",
        defaultValue: "Ada",
        disabled: true,
      },
    });

    const input = wrapper.element as HTMLInputElement;
    expect(input.value).toBe("Ada");
    expect(input).toBeDisabled();
    expect(input).toHaveAttribute("data-disabled");
  });

  it("exports createInputController", () => {
    expect(typeof createInputController).toBe("function");
  });
});
