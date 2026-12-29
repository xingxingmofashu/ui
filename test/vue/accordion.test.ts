import { enableAutoUnmount, mount } from "@vue/test-utils";
import { afterEach, describe, expect, it } from "vitest";
import { h, nextTick } from "vue";

import {
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "@xingxingmofashu/ui/vue/accordion";

enableAutoUnmount(afterEach);

function renderAccordion() {
  return mount(Accordion, {
    props: { defaultValue: ["shipping"] },
    slots: {
      default: () => [
        h(AccordionItem, { value: "shipping" }, {
          default: () => [
            h(AccordionHeader, null, {
              default: () => h(AccordionTrigger, null, { default: () => "Shipping" }),
            }),
            h(AccordionPanel, null, {
              default: () => "Arrives in five days.",
            }),
          ],
        }),
        h(AccordionItem, { value: "returns" }, {
          default: () => [
            h(AccordionHeader, null, {
              default: () => h(AccordionTrigger, null, { default: () => "Returns" }),
            }),
            h(AccordionPanel, null, {
              default: () => "Return within 30 days.",
            }),
          ],
        }),
      ],
    },
  });
}

describe("v2 Vue Accordion", () => {
  it("renders UI SDK accordion parts with theme classes and decoration", () => {
    const wrapper = renderAccordion();
    const root = wrapper.element;

    expect(root).toHaveAttribute("data-slot", "accordion");
    expect(root.querySelector('[data-ui-slot="glass"]')).toHaveClass(
      "ui-glass",
      "ui-glass-highlight",
    );
    expect(root.querySelector('[data-ui-slot="overlay"]')).toHaveClass(
      "ui-glass-rim",
    );

    const trigger = wrapper.get("button");
    expect(trigger.attributes("data-slot")).toBe("accordion-trigger");
    expect(trigger.attributes("data-open")).toBeDefined();
    expect(trigger.text()).toContain("Shipping");
    expect(wrapper.get("h3").text()).toContain("Shipping");

    const panel = wrapper.get('[data-slot="accordion-panel"]');
    expect(panel.text()).toContain("Arrives in five days.");
  });

  it("toggles panels through the SDK behavior", async () => {
    const wrapper = renderAccordion();
    const buttons = wrapper.findAll("button");
    const shipping = buttons[0]!;
    const returns = buttons[1]!;

    await returns.trigger("click");
    await nextTick();
    expect(returns.attributes("data-open")).toBeDefined();
    expect(shipping.attributes("data-open")).toBeUndefined();
  });

  it("merges class attrs into the accordion root", () => {
    const wrapper = mount(Accordion, {
      attrs: { class: "consumer-root" },
    });
    expect(wrapper.element).toHaveClass("consumer-root");
  });
});
