import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createRef, useState } from "react";
import { describe, expect, it, vi } from "vitest";

import {
  Input,
  InputClear,
  InputGroup,
  createInputController,
} from "@xingxingmofashu/ui/react/input";

function GroupedInput() {
  const [value, setValue] = useState("hello");
  const onValueChange = vi.fn((next: string) => setValue(next));

  return (
    <InputGroup size="lg" className="group-class" data-testid="group">
      <span>https://</span>
      <Input
        aria-label="Website"
        value={value}
        onValueChange={onValueChange}
      />
      <InputClear aria-label="Clear website">
        <span data-testid="clear-icon">x</span>
      </InputClear>
    </InputGroup>
  );
}

describe("v2 Input", () => {
  it("renders a styled native input and merges className", () => {
    render(
      <Input
        aria-label="Email"
        placeholder="you@example.com"
        className="consumer-class"
      />,
    );

    const input = screen.getByRole("textbox", { name: "Email" });
    expect(input).toHaveAttribute("data-slot", "input");
    expect(input).toHaveClass("ui-glass", "consumer-class");
    expect(input.className).toContain("--ui-input-height:36px");
    expect(input).toHaveAttribute("placeholder", "you@example.com");
  });

  it("supports sizes, defaultValue, disabled, and style", () => {
    render(
      <Input
        aria-label="Name"
        size="sm"
        defaultValue="Ada"
        disabled
        style={{ color: "red" }}
      />,
    );

    const input = screen.getByRole("textbox", { name: "Name" }) as HTMLInputElement;
    expect(input).toHaveValue("Ada");
    expect(input).toBeDisabled();
    expect(input).toHaveAttribute("data-disabled");
    expect(input.className).toContain("--ui-input-height:32px");
    expect(input).toHaveStyle({ color: "rgb(255, 0, 0)" });
  });

  it("composes InputGroup and InputClear with controlled state", async () => {
    const user = userEvent.setup();
    render(<GroupedInput />);

    const group = screen.getByTestId("group");
    expect(group).toHaveAttribute("data-slot", "input-group");
    expect(group).toHaveClass("ui-glass", "group-class");
    expect(group.className).toContain("--ui-input-height:40px");

    const input = screen.getByRole("textbox", { name: "Website" });
    expect(input).toHaveValue("hello");

    await user.click(screen.getByRole("button", { name: "Clear website" }));
    await waitFor(() => expect(input).toHaveValue(""));
  });

  it("forwards refs and supports controllers", () => {
    const ref = createRef<HTMLInputElement>();
    render(<Input ref={ref} aria-label="Email" />);

    expect(ref.current).toBe(screen.getByRole("textbox", { name: "Email" }));
    expect(typeof createInputController).toBe("function");
  });
});
