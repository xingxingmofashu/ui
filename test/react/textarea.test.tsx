import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { describe, expect, it } from "vitest";

import {
  Textarea,
  createInputController,
} from "@xingxingmofashu/ui/react/textarea";

function ControlledTextarea() {
  const [value, setValue] = useState("hello");
  return (
    <Textarea
      aria-label="Message"
      value={value}
      onValueChange={(next) => setValue(next)}
    />
  );
}

function ControllerTextarea() {
  const [message] = useState(createInputController);
  return (
    <>
      <Textarea aria-label="Message" controller={message} autoResize />
      <button type="button" onClick={() => message.setValue("On my way!")}>
        Quick reply
      </button>
    </>
  );
}

describe("v2 React Textarea", () => {
  it("renders a styled native textarea and merges className", () => {
    render(
      <Textarea
        aria-label="Message"
        size="sm"
        placeholder="Write a message"
        className="consumer-class"
        style={{ color: "red" }}
        rows={4}
      />,
    );

    const textarea = screen.getByRole("textbox", { name: "Message" });
    const root = textarea.parentElement!;
    expect(textarea.tagName).toBe("TEXTAREA");
    expect(textarea).toHaveAttribute("data-slot", "textarea");
    expect(textarea).toHaveClass("consumer-class");
    expect(root.className).toContain("--ui-textarea-min-height:72px");
    expect(root.querySelector('[data-ui-slot="glass"]')).toHaveClass(
      "ui-glass",
      "ui-glass-highlight",
    );
    expect(root.querySelector('[data-ui-slot="overlay"]')).toHaveClass(
      "ui-glass-rim",
    );
    expect(textarea).toHaveAttribute("placeholder", "Write a message");
    expect(textarea).toHaveAttribute("rows", "4");
    expect(textarea).toHaveStyle({ color: "rgb(255, 0, 0)" });
  });

  it("supports controlled values and reports changes", async () => {
    const user = userEvent.setup();
    render(<ControlledTextarea />);
    const textarea = screen.getByRole("textbox", { name: "Message" });
    expect(textarea).toHaveValue("hello");

    await user.type(textarea, "!");
    expect(textarea).toHaveValue("hello!");
  });

  it("supports disabled, readOnly, decoration overrides, and default values", () => {
    render(
      <>
        <Textarea
          aria-label="Disabled"
          defaultValue="Draft"
          disabled
          ui={{ glass: "custom-glass", overlay: "custom-overlay" }}
        />
        <Textarea aria-label="Read only" defaultValue="Fixed" readOnly />
      </>,
    );

    const disabled = screen.getByRole("textbox", { name: "Disabled" });
    expect(disabled).toHaveValue("Draft");
    expect(disabled).toBeDisabled();
    expect(disabled).toHaveAttribute("data-disabled");
    const root = disabled.parentElement!;
    expect(root.querySelector('[data-ui-slot="glass"]')).toHaveClass(
      "custom-glass",
    );
    expect(root.querySelector('[data-ui-slot="overlay"]')).toHaveClass(
      "custom-overlay",
    );

    const readOnly = screen.getByRole("textbox", { name: "Read only" });
    expect(readOnly).toHaveValue("Fixed");
    expect(readOnly).toHaveAttribute("readonly");
    expect(readOnly).toHaveAttribute("data-readonly");
  });

  it("forwards controllers and autoResize options", async () => {
    const user = userEvent.setup();
    render(<ControllerTextarea />);
    const textarea = screen.getByRole("textbox", { name: "Message" });
    expect(textarea).toHaveAttribute("data-slot", "textarea");

    await user.click(screen.getByRole("button", { name: "Quick reply" }));
    expect(textarea).toHaveValue("On my way!");
    expect(typeof createInputController).toBe("function");
  });
});
