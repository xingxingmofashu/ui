import { enableAutoUnmount, mount } from "@vue/test-utils";
import { afterEach, describe, expect, it } from "vitest";
import { defineComponent, h, nextTick, ref } from "vue";

import {
  Radio,
  RadioGroup,
  RadioIndicator,
  createRadioGroupController,
} from "@xingxingmofashu/ui/vue/radio";

enableAutoUnmount(afterEach);

describe("v2 Vue Radio", () => {
  it("renders a styled radio group and updates its value", async () => {
    const value = ref<string | null>("standard");
    const Demo = defineComponent({
      setup() {
        return () =>
          h(
            RadioGroup,
            {
              "aria-label": "Shipping speed",
              value: value.value,
              "onUpdate:value": (next: string | null) => {
                value.value = next;
              },
              class: "group-class",
              "data-testid": "group",
            },
            {
              default: () =>
                ["standard", "express"].map((speed) =>
                  h("label", { key: speed }, [
                    h(Radio, { value: speed, size: "sm" }, {
                      default: () => h(RadioIndicator),
                    }),
                    speed,
                  ]),
                ),
            },
          );
      },
    });

    const wrapper = mount(Demo, { attachTo: document.body });
    const group = wrapper.find('[data-testid="group"]');
    expect(group.attributes("data-slot")).toBe("radio-group");
    expect(group.classes()).toContain("group-class");

    const radios = wrapper.findAll('[data-slot="radio"]');
    expect(radios[0].classes()).toContain("ui-glass");
    expect(radios[0].attributes("class")).toContain("--ui-radio-size:18px");
    expect(radios[0].attributes("data-checked")).toBe("");
    const indicator = radios[0].find('[data-slot="radio-indicator"]');
    expect(indicator.classes()).toContain("bg-ui-ink");

    await radios[1].trigger("click");
    await nextTick();
    expect(radios[1].attributes("data-checked")).toBe("");
    expect(radios[0].attributes("data-unchecked")).toBe("");
    expect(value.value).toBe("express");
  });

  it("supports disabled, readOnly, and controllers", () => {
    const wrapper = mount(
      {
        render: () =>
          h("div", [
            h(
              RadioGroup,
              { "aria-label": "Disabled group", disabled: true, defaultValue: "a" },
              {
                default: () =>
                  h("label", [
                    h(Radio, { value: "a" }, {
                      default: () => h(RadioIndicator),
                    }),
                    "A",
                  ]),
              },
            ),
            h(
              RadioGroup,
              { "aria-label": "Read only group", readOnly: true, defaultValue: "b" },
              {
                default: () =>
                  h("label", [
                    h(Radio, { value: "b" }, {
                      default: () => h(RadioIndicator, { keepMounted: true }),
                    }),
                    "B",
                  ]),
              },
            ),
          ]),
      },
      { attachTo: document.body },
    );

    const radios = wrapper.findAll('[data-slot="radio"]');
    expect(radios[0].attributes("aria-disabled")).toBe("true");
    expect(radios[0].attributes("data-disabled")).toBe("");
    expect(radios[1].attributes("data-readonly")).toBe("");
    expect(radios[1].attributes("data-checked")).toBe("");
    expect(
      radios[1].find('[data-slot="radio-indicator"]').attributes("data-checked"),
    ).toBe("");
    expect(typeof createRadioGroupController).toBe("function");
  });
});
