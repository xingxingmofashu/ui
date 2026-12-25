import { enableAutoUnmount, mount } from "@vue/test-utils";
import { afterEach, describe, expect, it } from "vitest";
import { h } from "vue";

import {
  Field,
  FieldControl,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
  useFieldControl,
} from "@xingxingmofashu/ui/vue/field";
import { Input } from "@xingxingmofashu/ui/vue/input";

enableAutoUnmount(afterEach);

describe("v2 Vue Field", () => {
  it("renders themed parts and connects label, description, and error", () => {
    const wrapper = mount(
      Field,
      {
        props: { name: "email", invalid: true },
        attrs: { class: "field-class", "data-testid": "field" },
        slots: {
          default: () => [
            h(FieldLabel, { class: "label-class" }, { default: () => "Email" }),
            h(Input, { required: true }),
            h(
              FieldDescription,
              { class: "desc-class" },
              { default: () => "Help text" },
            ),
            h(FieldError, { class: "error-class" }, {
              default: () => "Invalid email",
            }),
          ],
        },
        attachTo: document.body,
      },
    );

    const field = wrapper.element as HTMLElement;
    expect(field).toHaveAttribute("data-slot", "field");
    expect(field).toHaveClass("field-class");
    expect(field).toHaveAttribute("data-invalid");

    const label = wrapper.find("label");
    expect(label.attributes("data-slot")).toBe("field-label");
    expect(label.classes()).toContain("label-class");
    expect(label.classes()).toContain("data-invalid:text-ui-danger");

    const input = wrapper.find("input");
    expect(input.attributes("aria-invalid")).toBe("true");
    const describedBy = input.attributes("aria-describedby") ?? "";
    const describedText = describedBy
      .split(" ")
      .map((id) => wrapper.element.ownerDocument.getElementById(id)?.textContent ?? "")
      .join(" ");
    expect(describedText).toContain("Help text");
    expect(describedText).toContain("Invalid email");

    const description = wrapper.find('[data-slot="field-description"]');
    expect(description.classes()).toContain("desc-class");
    expect(description.classes()).toContain("text-ui-ink/65");

    const error = wrapper.find('[data-slot="field-error"]');
    expect(error.classes()).toContain("error-class");
    expect(error.classes()).toContain("text-ui-danger");
  });

  it("marks disabled fields and disables the control", () => {
    const wrapper = mount(
      Field,
      {
        props: { disabled: true },
        slots: {
          default: () => [
            h(FieldLabel, null, { default: () => "Name" }),
            h(Input),
            h(FieldDescription, null, { default: () => "Disabled helper" }),
          ],
        },
        attachTo: document.body,
      },
    );

    const label = wrapper.find("label");
    expect(label.attributes("data-disabled")).toBe("");
    expect(label.classes()).toContain("data-disabled:opacity-60");

    const input = wrapper.find("input");
    expect((input.element as HTMLInputElement).disabled).toBe(true);

    const description = wrapper.find('[data-slot="field-description"]');
    expect(description.attributes("data-disabled")).toBe("");
  });

  it("renders field sets, legends, groups, and controls", () => {
    const wrapper = mount(
      FieldSet,
      {
        props: { disabled: true },
        attrs: { class: "set-class", "data-testid": "set" },
        slots: {
          default: () => [
            h(FieldLegend, { class: "legend-class" }, { default: () => "Address" }),
            h(FieldDescription, null, { default: () => "Set description" }),
            h(
              FieldGroup,
              { class: "group-class", "data-testid": "group" },
              {
                default: () =>
                  h(Field, null, {
                    default: () => [
                      h(FieldLabel, null, { default: () => "Street" }),
                      h(FieldControl, {
                        class: "control-class",
                        "data-testid": "control",
                      }),
                    ],
                  }),
              },
            ),
          ],
        },
        attachTo: document.body,
      },
    );

    const set = wrapper.find('[data-testid="set"]');
    expect(set.element.tagName).toBe("FIELDSET");
    expect(set.attributes("data-slot")).toBe("field-set");
    expect(set.classes()).toContain("set-class");
    expect(set.attributes("data-disabled")).toBe("");

    const legend = wrapper.find("legend");
    expect(legend.attributes("data-slot")).toBe("field-legend");
    expect(legend.classes()).toContain("legend-class");
    expect(legend.classes()).toContain("text-base");

    const group = wrapper.find('[data-testid="group"]');
    expect(group.attributes("data-slot")).toBe("field-group");
    expect(group.classes()).toContain("group-class");

    const control = wrapper.find('[data-testid="control"]');
    expect(control.element.tagName).toBe("INPUT");
    expect(control.classes()).toContain("control-class");
    const controlRoot = control.element.parentElement as HTMLElement;
    expect(controlRoot.className).toContain("--ui-field-control-height:36px");
    expect(controlRoot.querySelector('[data-ui-slot="glass"]')).toHaveClass(
      "ui-glass",
      "ui-glass-highlight",
    );
    expect(control.element).toBeDisabled();
  });

  it("forwards the render slot and exports useFieldControl", () => {
    const wrapper = mount(
      Field,
      {
        props: { disabled: true },
        slots: {
          default: () =>
            h(FieldLabel, null, {
              render: ({ props, state }: any) =>
                h(
                  "label",
                  { ...props, "data-testid": "render-label" },
                  state.disabled ? "Off" : "On",
                ),
            }),
        },
        attachTo: document.body,
      },
    );

    const label = wrapper.find('[data-testid="render-label"]');
    expect(label.attributes("data-slot")).toBe("field-label");
    expect(label.classes()).toContain("text-ui-ink");
    expect(label.text()).toBe("Off");
    expect(typeof useFieldControl).toBe("function");
  });
});
