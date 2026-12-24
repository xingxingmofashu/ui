import { mount, enableAutoUnmount } from "@vue/test-utils";
import { afterEach, describe, expect, it, vi } from "vitest";
import { h, nextTick } from "vue";

import { Button } from "@xingxingmofashu/ui-vue/button";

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
    expect(button).toHaveClass("rounded-full");
    expect(slot(button, "glass")).toHaveClass("ui-glass");
    expect(slot(button, "overlay")).toHaveClass("ui-glass-rim");
    expect(slot(button, "label")).toHaveTextContent("Save");
  });

  it("supports size, named icon slots, and ui overrides", () => {
    const wrapper = mount(Button, {
      props: {
        size: "sm",
        ui: { glass: "custom-glass", overlay: "custom-overlay" },
      },
      slots: {
        default: () => "Next",
        leading: () => h("svg", { "data-testid": "leading" }),
        trailing: () => h("svg", { "data-testid": "trailing" }),
      },
    });

    const button = wrapper.element;
    expect(slot(button, "base")).toHaveClass("h-7");
    expect(slot(button, "glass")).toHaveClass("custom-glass");
    expect(slot(button, "overlay")).toHaveClass("custom-overlay");
    expect(slot(button, "leading-icon")).toHaveAttribute("aria-hidden", "true");
    expect(slot(button, "trailing-icon")).toHaveAttribute("aria-hidden", "true");
    expect(
      button.querySelector('[data-testid="leading"]'),
    ).toBeTruthy();
  });

  it("merges class and style attrs reactively", async () => {
    const wrapper = mount(Button, {
      attrs: { class: "consumer-class", style: "color: red" },
      slots: { default: () => "Save" },
    });

    expect(wrapper.element).toHaveClass("consumer-class");
    expect(wrapper.element).toHaveStyle({ color: "rgb(255, 0, 0)" });

    await wrapper.setProps({ size: "lg" });
    expect(slot(wrapper.element, "base")).toHaveClass("h-9");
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
    expect(slot(wrapper.element, "label")).toHaveTextContent("Next");
  });
});
