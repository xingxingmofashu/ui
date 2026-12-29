import { enableAutoUnmount, mount } from "@vue/test-utils";
import { afterEach, describe, expect, it } from "vitest";
import { defineComponent, h, nextTick, ref } from "vue";

import {
  Switch,
  SwitchThumb,
  createSwitchController,
} from "@xingxingmofashu/ui/vue/switch";

enableAutoUnmount(afterEach);

describe("v2 Vue Switch", () => {
  it("renders a styled switch and thumb, then toggles", async () => {
    const wrapper = mount(
      {
        render: () =>
          h("label", [
            h(Switch, {
              "aria-label": "Airplane mode",
              class: "consumer-class",
            }, { default: () => h(SwitchThumb) }),
            " Airplane mode",
          ]),
      },
      { attachTo: document.body },
    );

    const control = wrapper.find('[data-slot="switch"]');
    expect(control.exists()).toBe(true);
    expect(control.classes()).toContain("consumer-class");
    expect(control.classes()).toContain("relative");
    expect(control.attributes("class")).toContain("--ui-input:transparent");
    const thumb = wrapper.find('[data-slot="switch-thumb"]');
    expect(thumb.exists()).toBe(true);
    expect(thumb.classes()).toContain("bg-ui-surface");
    expect(thumb.attributes("class")).toContain("box-shadow");

    await control.trigger("click");
    await nextTick();
    expect(control.attributes("data-checked")).toBe("");
    expect(thumb.attributes("data-checked")).toBe("");
  });

  it("supports v-model checked state", async () => {
    const checked = ref(false);
    const Demo = defineComponent({
      setup() {
        return () =>
          h(Switch, {
            "aria-label": "Weekly digest",
            checked: checked.value,
            "onUpdate:checked": (next: boolean) => {
              checked.value = next;
            },
          }, { default: () => h(SwitchThumb) });
      },
    });

    const wrapper = mount(Demo, { attachTo: document.body });
    const control = wrapper.find('[data-slot="switch"]');
    expect(control.attributes("data-unchecked")).toBe("");

    await control.trigger("click");
    await nextTick();
    expect(checked.value).toBe(true);
    expect(control.attributes("data-checked")).toBe("");

    await control.trigger("click");
    await nextTick();
    expect(checked.value).toBe(false);
    expect(control.attributes("data-unchecked")).toBe("");
  });

  it("supports disabled, readOnly, custom thumb content, and controllers", () => {
    const wrapper = mount(
      {
        render: () =>
          h("div", [
            h(Switch, { "aria-label": "Disabled", disabled: true }, {
              default: () => h(SwitchThumb),
            }),
            h(Switch, {
              "aria-label": "Read only",
              readOnly: true,
              defaultChecked: true,
            }, {
              default: () =>
                h(SwitchThumb, null, {
                  default: () => h("span", { "data-testid": "thumb-icon" }),
                }),
            }),
          ]),
      },
      { attachTo: document.body },
    );

    const switches = wrapper.findAll('[data-slot="switch"]');
    expect(switches[0].attributes("data-disabled")).toBe("");
    expect((switches[0].element as HTMLButtonElement).disabled).toBe(true);
    expect(switches[1].attributes("data-readonly")).toBe("");
    expect(switches[1].attributes("data-checked")).toBe("");
    expect(wrapper.find('[data-testid="thumb-icon"]').exists()).toBe(true);
    expect(typeof createSwitchController).toBe("function");
  });
});
