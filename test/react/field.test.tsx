import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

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
} from "@xingxingmofashu/ui/react/field";
import { Input } from "@xingxingmofashu/ui/react/input";

describe("v2 React Field", () => {
  it("renders themed parts and connects label, description, and error", () => {
    render(
      <Field
        name="email"
        invalid
        className="field-class"
        data-testid="field"
      >
        <FieldLabel className="label-class">Email</FieldLabel>
        <Input required />
        <FieldDescription className="desc-class">Help text</FieldDescription>
        <FieldError className="error-class">Invalid email</FieldError>
      </Field>,
    );

    const field = screen.getByTestId("field");
    expect(field).toHaveAttribute("data-slot", "field");
    expect(field).toHaveClass("field-class");
    expect(field).toHaveAttribute("data-invalid");

    const label = screen.getByText("Email");
    expect(label).toHaveAttribute("data-slot", "field-label");
    expect(label).toHaveClass("label-class", "data-invalid:text-ui-danger");
    expect(label.className).toContain("data-required:after:content");

    const input = screen.getByRole("textbox", { name: "Email" });
    expect(input).toHaveAttribute("aria-invalid", "true");
    const describedBy = input.getAttribute("aria-describedby");
    expect(describedBy).toBeTruthy();
    const describedText = (describedBy ?? "")
      .split(" ")
      .map((id) => document.getElementById(id)?.textContent ?? "")
      .join(" ");
    expect(describedText).toContain("Help text");
    expect(describedText).toContain("Invalid email");

    const description = screen.getByText("Help text");
    expect(description).toHaveAttribute("data-slot", "field-description");
    expect(description).toHaveClass("desc-class", "text-ui-ink/65");

    const error = screen.getByText("Invalid email");
    expect(error).toHaveAttribute("data-slot", "field-error");
    expect(error).toHaveClass("error-class", "text-ui-danger");
  });

  it("marks disabled fields and disables the control", () => {
    render(
      <Field disabled>
        <FieldLabel>Name</FieldLabel>
        <Input />
        <FieldDescription>Disabled helper</FieldDescription>
      </Field>,
    );

    const label = screen.getByText("Name");
    expect(label).toHaveAttribute("data-disabled");
    expect(label).toHaveClass("data-disabled:opacity-60");

    const input = screen.getByRole("textbox", { name: "Name" });
    expect(input).toBeDisabled();

    const description = screen.getByText("Disabled helper");
    expect(description).toHaveAttribute("data-disabled");
  });

  it("renders field sets, legends, groups, and controls", () => {
    render(
      <FieldSet disabled className="set-class" data-testid="set">
        <FieldLegend className="legend-class">Address</FieldLegend>
        <FieldDescription>Set description</FieldDescription>
        <FieldGroup className="group-class" data-testid="group">
          <Field>
            <FieldLabel>Street</FieldLabel>
            <FieldControl className="control-class" data-testid="control" />
          </Field>
        </FieldGroup>
      </FieldSet>,
    );

    const set = screen.getByTestId("set");
    expect(set.tagName).toBe("FIELDSET");
    expect(set).toHaveAttribute("data-slot", "field-set");
    expect(set).toHaveClass("set-class");
    expect(set).toHaveAttribute("data-disabled");

    const legend = screen.getByText("Address");
    expect(legend.tagName).toBe("LEGEND");
    expect(legend).toHaveAttribute("data-slot", "field-legend");
    expect(legend).toHaveClass("legend-class", "text-base");
    expect(legend.className).toContain("--ui-drop-shadow-label");

    const group = screen.getByTestId("group");
    expect(group).toHaveAttribute("data-slot", "field-group");
    expect(group).toHaveClass("group-class", "flex-col");

    const control = screen.getByTestId("control");
    expect(control.tagName).toBe("INPUT");
    expect(control).toHaveClass("control-class");
    expect(control.parentElement?.className).toContain("--ui-field-control-height:36px");
    expect(
      control.parentElement?.querySelector('[data-ui-slot="glass"]'),
    ).toHaveClass("ui-glass", "ui-glass-highlight");
    expect(control).toBeDisabled();
  });

  it("forwards render props and state to UI SDK parts", () => {
    render(
      <Field disabled>
        <FieldLabel
          render={(props, state) => (
            <label {...props} data-testid="render-label">
              {state.disabled ? "Off" : "On"}
            </label>
          )}
        />
      </Field>,
    );

    const label = screen.getByTestId("render-label");
    expect(label).toHaveAttribute("data-slot", "field-label");
    expect(label).toHaveClass("text-ui-ink");
    expect(label).toHaveTextContent("Off");
    expect(typeof useFieldControl).toBe("function");
  });
});
