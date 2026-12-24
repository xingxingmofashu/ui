import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createRef } from "react";
import { describe, expect, it, vi } from "vitest";

import { Button, type ButtonProps } from "../../src/react/button";

function slot(element: Element, name: string) {
  const node = element.querySelector<HTMLElement>(`[data-ui-slot="${name}"]`);
  if (!node) {
    throw new Error(`Expected slot "${name}".`);
  }
  return node;
}

describe("v2 Button", () => {
  it("renders a styled button with decoration slots", () => {
    render(<Button>Save</Button>);

    const button = screen.getByRole("button", { name: "Save" });

    expect(button).toHaveAttribute("data-slot", "button");
    expect(button).toHaveClass("rounded-full");
    expect(slot(button, "glass")).toHaveClass("ui-glass");
    expect(slot(button, "overlay")).toHaveClass("ui-glass-rim");
    expect(slot(button, "label")).toHaveTextContent("Save");
  });

  it("supports sizes, icons, and ui overrides", () => {
    render(
      <Button
        size="sm"
        leadingIcon={<svg data-testid="leading" />}
        trailingIcon={<svg data-testid="trailing" />}
        ui={{ glass: "custom-glass", overlay: "custom-overlay" }}
      >
        Next
      </Button>,
    );

    const button = screen.getByRole("button", { name: "Next" });
    expect(slot(button, "glass")).toHaveClass("custom-glass");
    expect(slot(button, "overlay")).toHaveClass("custom-overlay");
    expect(slot(button, "leading-icon")).toHaveAttribute("aria-hidden", "true");
    expect(slot(button, "trailing-icon")).toHaveAttribute("aria-hidden", "true");
    expect(button.querySelector(".h-7")).toBeInTheDocument();
  });

  it("merges className strings and state functions", () => {
    const { rerender } = render(
      <Button className="static-class">Save</Button>,
    );
    expect(screen.getByRole("button")).toHaveClass("static-class");

    rerender(
      <Button
        disabled
        className={(state) => (state.disabled ? "is-disabled" : "is-enabled")}
      >
        Save
      </Button>,
    );

    const button = screen.getByRole("button");
    expect(button).toHaveClass("is-disabled");
    expect(button).not.toHaveClass("is-enabled");
  });

  it("tracks pending async actions", async () => {
    const user = userEvent.setup();
    let resolve!: () => void;
    const promise = new Promise<void>((done) => {
      resolve = done;
    });
    const onClick = vi.fn(() => promise);

    render(<Button onClick={onClick}>Save</Button>);

    const button = screen.getByRole("button", { name: "Save" });
    await user.click(button);

    expect(onClick).toHaveBeenCalledTimes(1);
    await waitFor(() => expect(button).toHaveAttribute("data-pending"));

    resolve();
    await waitFor(() => expect(button).not.toHaveAttribute("data-pending"));
  });

  it("forwards refs", () => {
    const ref = createRef<HTMLButtonElement>();
    render(<Button ref={ref}>Save</Button>);

    expect(ref.current).toBe(screen.getByRole("button", { name: "Save" }));
  });

  it("supports render elements", () => {
    render(
      <Button render={<a href="/next" />}>
        Next
      </Button>,
    );

    const link = screen.getByRole("link", { name: "Next" });
    expect(link).toHaveAttribute("href", "/next");
    expect(link.querySelector('[data-ui-slot="label"]')).toHaveTextContent("Next");
  });

  it("keeps SDK props visible in its public type", () => {
    const props: ButtonProps = { disabled: true, focusableWhenDisabled: true };
    expect(props.disabled).toBe(true);
  });
});
