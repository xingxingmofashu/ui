import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { describe, expect, it, vi } from "vitest";

import {
  Checkbox,
  CheckboxGroup,
  CheckboxIndicator,
  createCheckboxController,
  createCheckboxGroupController,
} from "@xingxingmofashu/ui/react/checkbox";

function GroupedCheckboxes() {
  const [value, setValue] = useState<string[]>(["design"]);

  return (
    <CheckboxGroup
      aria-label="Topics"
      value={value}
      onValueChange={setValue}
      allValues={["design", "engineering"]}
      className="group-class"
      data-testid="group"
    >
      <label>
        <Checkbox parent>
          <CheckboxIndicator />
        </Checkbox>
        All topics
      </label>
      <label>
        <Checkbox value="design">
          <CheckboxIndicator />
        </Checkbox>
        Design
      </label>
      <label>
        <Checkbox value="engineering">
          <CheckboxIndicator />
        </Checkbox>
        Engineering
      </label>
    </CheckboxGroup>
  );
}

describe("v2 React Checkbox", () => {
  it("renders a styled checkbox, merges className, and toggles", async () => {
    const user = userEvent.setup();
    render(
      <label>
        <Checkbox aria-label="Accept terms" size="sm" className="consumer-class">
          <CheckboxIndicator />
        </Checkbox>
        Accept terms
      </label>,
    );

    const checkbox = screen.getByRole("checkbox", { name: "Accept terms" });
    expect(checkbox).toHaveAttribute("data-slot", "checkbox");
    expect(checkbox).toHaveClass("ui-glass", "consumer-class");
    expect(checkbox.className).toContain("--ui-checkbox-size:18px");
    expect(checkbox).toHaveAttribute("data-unchecked");

    await user.click(checkbox);
    expect(checkbox).toHaveAttribute("data-checked");
    expect(
      checkbox.querySelector('[data-slot="checkbox-indicator"] svg'),
    ).toBeTruthy();
  });

  it("supports checked, indeterminate, and indicator children", () => {
    render(
      <>
        <Checkbox aria-label="Checked" defaultChecked>
          <CheckboxIndicator>
            <span data-testid="custom-icon">✓</span>
          </CheckboxIndicator>
        </Checkbox>
        <Checkbox aria-label="Mixed" defaultChecked="indeterminate">
          <CheckboxIndicator data-testid="mixed-indicator" />
        </Checkbox>
      </>,
    );

    const checked = screen.getByRole("checkbox", { name: "Checked" });
    expect(checked).toHaveAttribute("data-checked");
    expect(screen.getByTestId("custom-icon")).toHaveTextContent("✓");

    const mixed = screen.getByRole("checkbox", { name: "Mixed" });
    expect(mixed).toHaveAttribute("data-indeterminate");
    expect(mixed).toHaveAttribute("aria-checked", "mixed");
    expect(
      screen
        .getByTestId("mixed-indicator")
        .querySelector("svg.lucide-minus"),
    ).toBeTruthy();
  });

  it("supports groups, parent checkboxes, and controllers", async () => {
    const user = userEvent.setup();
    render(<GroupedCheckboxes />);

    const group = screen.getByTestId("group");
    expect(group).toHaveAttribute("data-slot", "checkbox-group");
    expect(group).toHaveClass("group-class");

    const parent = screen.getByRole("checkbox", { name: "All topics" });
    expect(parent).toHaveAttribute("aria-checked", "mixed");

    await user.click(screen.getByRole("checkbox", { name: "Engineering" }));
    expect(parent).toHaveAttribute("aria-checked", "true");

    await user.click(parent);
    expect(parent).toHaveAttribute("aria-checked", "false");
    expect(screen.getByRole("checkbox", { name: "Design" })).toHaveAttribute(
      "data-unchecked",
    );
  });

  it("supports disabled, readOnly, and exports controllers", () => {
    const onChange = vi.fn();
    render(
      <>
        <Checkbox aria-label="Disabled" disabled onCheckedChange={onChange}>
          <CheckboxIndicator />
        </Checkbox>
        <Checkbox aria-label="Read only" readOnly defaultChecked>
          <CheckboxIndicator />
        </Checkbox>
      </>,
    );

    const disabled = screen.getByRole("checkbox", { name: "Disabled" });
    expect(disabled).toBeDisabled();
    expect(disabled).toHaveAttribute("data-disabled");

    const readOnly = screen.getByRole("checkbox", { name: "Read only" });
    expect(readOnly).toHaveAttribute("data-readonly");
    expect(readOnly).toHaveAttribute("data-checked");
    expect(typeof createCheckboxController).toBe("function");
    expect(typeof createCheckboxGroupController).toBe("function");
  });
});
