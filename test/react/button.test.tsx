import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createRef } from "react";
import { describe, expect, it, vi } from "vitest";

import { Button, type ButtonProps } from "@xingxingmofashu/ui/react/button";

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
    expect(button).not.toHaveClass("rounded-full", "bg-transparent");
    expect(slot(button, "glass")).toHaveClass("ui-glass");
    expect(slot(button, "overlay")).toHaveClass("ui-glass-rim");
    expect(button).toHaveTextContent("Save");
  });

  it("forwards SDK props and renders children directly", () => {
    render(
      <Button aria-label="Next" disabled focusableWhenDisabled>
        <svg data-testid="icon" />
        Next
      </Button>,
    );

    const button = screen.getByRole("button", { name: "Next" });
    expect(button).toHaveAttribute("aria-disabled", "true");
    expect(button).toHaveAttribute("data-disabled");
    expect(button).toHaveTextContent("Next");
    expect(button.querySelector('[data-testid="icon"]')).toBeTruthy();
  });

  it("merges className strings and state functions", () => {
    render(
      <Button
        className={(state) => (state.pending ? "pending-class" : "idle-class")}
      >
        Save
      </Button>,
    );

    expect(screen.getByRole("button", { name: "Save" })).toHaveClass(
      "idle-class",
      "relative",
      "isolate",
    );
  });

  it("supports render elements", () => {
    render(
      <Button render={<a href="/next" />}>
        Next
      </Button>,
    );

    const link = screen.getByRole("link", { name: "Next" });
    expect(link).toHaveAttribute("href", "/next");
    expect(link).toHaveTextContent("Next");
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

  it("keeps SDK props visible in its public type", () => {
    const props: ButtonProps = {
      disabled: true,
      focusableWhenDisabled: true,
      pendingAnnouncement: "Saving",
    };
    expect(props.disabled).toBe(true);
  });
});
