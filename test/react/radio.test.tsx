import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { describe, expect, it } from "vitest";

import {
  Radio,
  RadioGroup,
  RadioIndicator,
  createRadioGroupController,
} from "@xingxingmofashu/ui/react/radio";

function ControlledRadioGroup() {
  const [value, setValue] = useState<string | null>("standard");

  return (
    <RadioGroup
      aria-label="Shipping speed"
      value={value}
      onValueChange={setValue}
      className="group-class"
      data-testid="group"
    >
      {["standard", "express"].map((speed) => (
        <label key={speed}>
          <Radio value={speed} size="sm">
            <RadioIndicator />
          </Radio>
          {speed}
        </label>
      ))}
    </RadioGroup>
  );
}

describe("v2 React Radio", () => {
  it("renders a styled radio group and updates its value", async () => {
    const user = userEvent.setup();
    render(<ControlledRadioGroup />);

    const group = screen.getByTestId("group");
    expect(group).toHaveAttribute("data-slot", "radio-group");
    expect(group).toHaveClass("group-class");

    const standard = screen.getByRole("radio", { name: "standard" });
    const express = screen.getByRole("radio", { name: "express" });
    expect(standard).toHaveAttribute("data-slot", "radio");
    expect(standard).toHaveClass("ui-glass");
    expect(standard.className).toContain("--ui-radio-size:18px");
    expect(standard).toHaveAttribute("data-checked");
    expect(
      standard.querySelector('[data-slot="radio-indicator"]'),
    ).toHaveClass("bg-ui-ink");

    await user.click(express);
    expect(express).toHaveAttribute("data-checked");
    expect(standard).toHaveAttribute("data-unchecked");
  });

  it("supports disabled, readOnly, and controllers", () => {
    render(
      <>
        <RadioGroup aria-label="Disabled group" disabled defaultValue="a">
          <label>
            <Radio value="a">
              <RadioIndicator />
            </Radio>
            A
          </label>
        </RadioGroup>
        <RadioGroup aria-label="Read only group" readOnly defaultValue="b">
          <label>
            <Radio value="b" disabled={false}>
              <RadioIndicator keepMounted />
            </Radio>
            B
          </label>
        </RadioGroup>
      </>,
    );

    const disabled = screen.getByRole("radio", { name: "A" });
    expect(disabled).toHaveAttribute("aria-disabled", "true");
    expect(disabled).toHaveAttribute("data-disabled");

    const readOnly = screen.getByRole("radio", { name: "B" });
    expect(readOnly).toHaveAttribute("data-readonly");
    expect(readOnly).toHaveAttribute("data-checked");
    expect(
      readOnly.querySelector('[data-slot="radio-indicator"]'),
    ).toHaveAttribute("data-checked");
    expect(typeof createRadioGroupController).toBe("function");
  });
});
