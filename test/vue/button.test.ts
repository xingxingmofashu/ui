import { enableAutoUnmount, mount } from "@vue/test-utils";
import { afterEach, describe, expect, it, vi } from "vitest";
import { h, nextTick } from "vue";

import { Button } from "@xingxingmofashu/ui/vue/button";

enableAutoUnmount(afterEach);

function slot(element: Element, name: string) {
  const node = element.querySelector<HTMLElement>(`[data-ui-slot="${name}"]`);
  if (!node) {
    throw new Error(`Expected slot "${name}".`);
  }
  return node;
}

describe("v2 Vue Button", () => {
  it("renders a styled button with decoration slots", () => {
    const wrapper = mount(Button, {
      attrs: { "aria-label": "Save" },
      slots: { default: () => "Save" },
    });

    const button = wrapper.element;
    expect(button.tagName).toBe("BUTTON");
    expect(button).toHaveAttribute("data-slot", "button");
    expect(button).toHaveAttribute("aria-label", "Save");
    expect(button).not.toHaveClass("rounded-full", "bg-transparent");
    expect(slot(button, "glass")).toHaveClass("ui-glass");
    expect(slot(button, "overlay")).toHaveClass("ui-glass-rim");
    expect(button).toHaveTextContent("Save");
  });

  it("forwards SDK props and renders children directly", () => {
    const wrapper = mount(Button, {
      attrs: {
        "aria-label": "Next",
        disabled: true,
        focusableWhenDisabled: true,
      },
      slots: {
        default: () => [h("svg", { "data-testid": "icon" }), "Next"],
      },
    });

    const button = wrapper.element;
    expect(button).toHaveAttribute("aria-disabled", "true");
    expect(button).toHaveAttribute("data-disabled");
    expect(button).toHaveTextContent("Next");
    expect(button.querySelector('[data-testid="icon"]')).toBeTruthy();
  });

  it("merges class and style attrs reactively", () => {
    const wrapper = mount(Button, {
      attrs: { class: "consumer-class", style: "color: red" },
      slots: { default: () => "Save" },
    });

    expect(wrapper.element).toHaveClass(
      "consumer-class",
      "relative",
      "isolate",
    );
    expect(wrapper.element).toHaveStyle({ color: "rgb(255, 0, 0)" });
  });

  it("handles clicks and asynchronous pending state", async () => {
    let resolve!: () => void;
    const promise = new Promise<void>((done) => {
      resolve = done;
    });
    const onClick = vi.fn(() => promise);

    const wrapper = mount(Button, {
      attrs: { onClick },
      slots: { default: () => "Save" },
    });

    await wrapper.trigger("click");
    expect(onClick).toHaveBeenCalled();
    await nextTick();
    expect(wrapper.element).toHaveAttribute("data-pending");

    resolve();
    await promise;
    await nextTick();
    expect(wrapper.element).not.toHaveAttribute("data-pending");
  });

  it("supports the render slot", () => {
    const wrapper = mount(Button, {
      slots: {
        default: () => "Next",
        render: ({ props, children }) =>
          h("a", { ...props, href: "/next" }, [h(children)]),
      },
    });

    expect(wrapper.element.tagName).toBe("A");
    expect(wrapper.element).toHaveAttribute("href", "/next");
    expect(wrapper.element).toHaveTextContent("Next");
    expect(slot(wrapper.element, "glass")).toHaveClass("ui-glass");
  });
});
