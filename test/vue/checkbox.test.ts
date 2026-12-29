import { enableAutoUnmount, mount } from "@vue/test-utils";
import { afterEach, describe, expect, it } from "vitest";
import { defineComponent, h, nextTick, ref } from "vue";

import {
  Checkbox,
  CheckboxGroup,
  CheckboxIndicator,
  createCheckboxController,
  createCheckboxGroupController,
} from "@xingxingmofashu/ui/vue/checkbox";

enableAutoUnmount(afterEach);

describe("v2 Vue Checkbox", () => {
  it("renders a styled checkbox, merges attrs, and toggles", async () => {
    const wrapper = mount(
      {
        render: () =>
          h(
            Checkbox,
            {
              "aria-label": "Accept terms",
              class: "consumer-class",
              defaultChecked: true,
            },
            {
              default: () => h(CheckboxIndicator),
            },
          ),
      },
      { attachTo: document.body },
    );

    const checkbox = wrapper.find('[data-slot="checkbox"]');
    expect(checkbox.attributes("data-slot")).toBe("checkbox");
    expect(checkbox.classes()).toContain("consumer-class");
    expect(checkbox.find('[data-ui-slot="glass"]').classes()).toContain(
      "ui-glass",
    );
    expect(checkbox.attributes("data-checked")).toBe("");
    const indicator = wrapper.find('[data-slot="checkbox-indicator"]');
    expect(indicator.exists()).toBe(true);

    await checkbox.trigger("click");
    await nextTick();
    expect(checkbox.attributes("data-unchecked")).toBe("");
  });

  it("renders indeterminate state and custom indicator content", () => {
    const mixed = mount(
      {
        render: () =>
          h(
            Checkbox,
            {
              "aria-label": "Mixed",
              defaultChecked: "indeterminate",
            },
            {
              default: () => h(CheckboxIndicator, { "data-testid": "indicator" }),
            },
          ),
      },
      { attachTo: document.body },
    );

    const checkbox = mixed.find('[role="checkbox"]');
    expect(checkbox.attributes("data-indeterminate")).toBe("");
    expect(checkbox.attributes("aria-checked")).toBe("mixed");
    expect(mixed.find('[data-testid="indicator"]').exists()).toBe(true);

    const custom = mount(
      {
        render: () =>
          h(Checkbox, { "aria-label": "Custom", defaultChecked: true }, {
            default: () =>
              h(CheckboxIndicator, null, {
                default: () => h("span", { "data-testid": "custom-icon" }, "✓"),
              }),
          }),
      },
      { attachTo: document.body },
    );
    expect(custom.find('[data-testid="custom-icon"]').text()).toBe("✓");
  });

  it("supports groups, parent checkboxes, and controlled values", async () => {
    const value = ref(["design"]);
    const Demo = defineComponent({
      setup() {
        return () =>
          h(
            CheckboxGroup,
            {
              "aria-label": "Topics",
              value: value.value,
              "onUpdate:value": (next: string[]) => {
                value.value = next;
              },
              allValues: ["design", "engineering"],
              class: "group-class",
              "data-testid": "group",
            },
            {
              default: () => [
                h("label", null, [
                  h(Checkbox, { parent: true }, {
                    default: () => h(CheckboxIndicator),
                  }),
                  " All topics",
                ]),
                h("label", null, [
                  h(Checkbox, { value: "design" }, {
                    default: () => h(CheckboxIndicator),
                  }),
                  " Design",
                ]),
                h("label", null, [
                  h(Checkbox, { value: "engineering" }, {
                    default: () => h(CheckboxIndicator),
                  }),
                  " Engineering",
                ]),
              ],
            },
          );
      },
    });

    const wrapper = mount(Demo, { attachTo: document.body });
    const group = wrapper.find('[data-testid="group"]');
    expect(group.attributes("data-slot")).toBe("checkbox-group");
    expect(group.classes()).toContain("group-class");

    const checkboxes = wrapper.findAll('[role="checkbox"]');
    expect(checkboxes[0].attributes("aria-checked")).toBe("mixed");

    await checkboxes[2].trigger("click");
    await nextTick();
    expect(checkboxes[0].attributes("aria-checked")).toBe("true");

    await checkboxes[0].trigger("click");
    await nextTick();
    expect(checkboxes[0].attributes("aria-checked")).toBe("false");
    expect(value.value).toEqual([]);
  });

  it("supports disabled, readOnly, and exports controllers", () => {
    const wrapper = mount(
      {
        render: () =>
          h("div", [
            h(Checkbox, { disabled: true }, {
              default: () => h(CheckboxIndicator),
            }),
            h(Checkbox, { readOnly: true, defaultChecked: true }, {
              default: () => h(CheckboxIndicator),
            }),
          ]),
      },
      { attachTo: document.body },
    );

    const checkboxes = wrapper.findAll('[data-slot="checkbox"]');
    expect(checkboxes[0].attributes("aria-disabled")).toBe("true");
    expect(checkboxes[0].attributes("data-disabled")).toBe("");
    expect((checkboxes[0].element as HTMLButtonElement).disabled).toBe(true);
    expect(checkboxes[1].attributes("data-readonly")).toBe("");
    expect(checkboxes[1].attributes("data-checked")).toBe("");
    expect(typeof createCheckboxController).toBe("function");
    expect(typeof createCheckboxGroupController).toBe("function");
  });
});
