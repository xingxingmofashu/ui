import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createRef } from "react";
import { describe, expect, expectTypeOf, it, vi } from "vitest";

import { Button, type ButtonProps } from "../../src/components/button";

function getSlot(element: HTMLElement, slot: string) {
  const node = element.querySelector<HTMLElement>(`[data-slot="${slot}"]`);

  if (!node) {
    throw new Error(`Button slot "${slot}" was not rendered.`);
  }

  return node;
}

describe("Button", () => {
  it("uses children for its content and does not expose a label prop", () => {
    expectTypeOf<ButtonProps>().toHaveProperty("children");
    expectTypeOf<ButtonProps>().not.toHaveProperty("label");
  });

  describe("accessible names", () => {
    it("uses the visible content as its accessible name", () => {
      render(<Button>Continue</Button>);

      expect(
        screen.getByRole("button", { name: "Continue" }),
      ).toBeInTheDocument();
    });

    it("supports aria-label for icon-only buttons", () => {
      render(<Button aria-label="Add item" leadingIcon={<svg />} />);

      const buttonElement = screen.getByRole("button", { name: "Add item" });

      expect(buttonElement).toBeInTheDocument();
      expect(getSlot(buttonElement, "leading-icon")).toHaveAttribute(
        "aria-hidden",
        "true",
      );
    });

    it("supports aria-labelledby for icon-only buttons", () => {
      render(
        <>
          <span id="next-label">Next</span>
          <Button aria-labelledby="next-label" leadingIcon={<svg />} />
        </>,
      );

      expect(screen.getByRole("button", { name: "Next" })).toBeInTheDocument();
    });

    it("marks icons as decorative when the button has an accessible name", () => {
      render(
        <Button
          leadingIcon={<svg data-testid="leading-icon" />}
          trailingIcon={<svg data-testid="trailing-icon" />}
        >
          Next
        </Button>,
      );

      const buttonElement = screen.getByRole("button", { name: "Next" });

      expect(getSlot(buttonElement, "leading-icon")).toHaveAttribute(
        "aria-hidden",
        "true",
      );
      expect(getSlot(buttonElement, "trailing-icon")).toHaveAttribute(
        "aria-hidden",
        "true",
      );
    });
  });

  describe("sizes", () => {
    it("defaults to md and keeps content-driven width", () => {
      render(<Button>Default</Button>);

      const buttonElement = screen.getByRole("button");

      expect(buttonElement).toHaveClass("max-w-full");
      expect(buttonElement).not.toHaveClass("w-[8rem]");
      expect(getSlot(buttonElement, "base")).toHaveClass(
        "h-8",
        "px-3",
        "text-sm",
        "gap-1.5",
      );
      expect(getSlot(buttonElement, "glass")).toHaveClass("overflow-hidden");
    });

    it.each([
      ["xs", "h-6", "text-xs"],
      ["sm", "h-7", "text-xs"],
      ["md", "h-8", "text-sm"],
      ["lg", "h-9", "text-sm"],
      ["xl", "h-10", "text-base"],
    ] as const)("applies the %s size", (size, heightClass, textClass) => {
      render(<Button size={size}>Sized</Button>);

      const base = getSlot(screen.getByRole("button"), "base");

      expect(base).toHaveClass(heightClass, textClass);
    });

    it.each([
      ["xs", "[&_svg]:size-4"],
      ["sm", "[&_svg]:size-4"],
      ["md", "[&_svg]:size-5"],
      ["lg", "[&_svg]:size-5"],
      ["xl", "[&_svg]:size-6"],
    ] as const)("constrains %s icons to the button size", (size, iconClass) => {
      render(
        <Button
          size={size}
          leadingIcon={<svg />}
          trailingIcon={<svg />}
        >
          {size}
        </Button>,
      );

      const buttonElement = screen.getByRole("button");

      expect(getSlot(buttonElement, "leading-icon")).toHaveClass(iconClass);
      expect(getSlot(buttonElement, "trailing-icon")).toHaveClass(iconClass);
    });

    it("renders both icon slots in matching decorative containers", () => {
      render(
        <Button leadingIcon={<svg />} trailingIcon={<svg />}>
          Both
        </Button>,
      );

      const buttonElement = screen.getByRole("button", { name: "Both" });
      const leading = getSlot(buttonElement, "leading-icon");
      const trailing = getSlot(buttonElement, "trailing-icon");

      expect(leading.className).toBe(trailing.className);
      expect(leading).toHaveAttribute("aria-hidden", "true");
      expect(trailing).toHaveAttribute("aria-hidden", "true");
    });

    it("caps its width to the container", () => {
      render(<Button>Wide</Button>);

      const buttonElement = screen.getByRole("button");

      expect(buttonElement).toHaveClass("max-w-full");
      expect(getSlot(buttonElement, "base")).toHaveClass("w-full");
    });

    it("uses the shared glass material layers", () => {
      render(<Button>Glass</Button>);

      const buttonElement = screen.getByRole("button");

      expect(getSlot(buttonElement, "base")).toHaveClass("isolate");
      expect(getSlot(buttonElement, "glass")).toHaveClass(
        "ui-glass",
        "ui-glass-inner",
        "ui-glass-highlight",
      );
      expect(getSlot(buttonElement, "overlay")).toHaveClass("ui-glass-rim");
    });
  });

  describe("styling", () => {
    it("applies className to the root only", () => {
      render(
        <Button
          className="custom-root"
          leadingIcon={<svg />}
          trailingIcon={<svg />}
        >
          Styled
        </Button>,
      );

      const buttonElement = screen.getByRole("button", { name: "Styled" });

      expect(buttonElement).toHaveClass("custom-root");
      expect(getSlot(buttonElement, "base")).not.toHaveClass("custom-root");
      expect(getSlot(buttonElement, "label")).not.toHaveClass("custom-root");
      expect(getSlot(buttonElement, "leading-icon")).not.toHaveClass(
        "custom-root",
      );
      expect(getSlot(buttonElement, "trailing-icon")).not.toHaveClass(
        "custom-root",
      );
    });

    it("applies ui classes to internal slots", () => {
      render(
        <Button
          className="custom-root"
          leadingIcon={<svg />}
          trailingIcon={<svg />}
          ui={{
            root: "ui-root",
            base: "ui-base",
            glass: "ui-glass",
            overlay: "ui-overlay",
            label: "ui-label",
            leadingIcon: "ui-leading",
            trailingIcon: "ui-trailing",
          }}
        >
          Internal
        </Button>,
      );

      const buttonElement = screen.getByRole("button", { name: "Internal" });

      expect(buttonElement).toHaveClass("ui-root", "custom-root");
      expect(getSlot(buttonElement, "base")).toHaveClass("ui-base");
      expect(getSlot(buttonElement, "glass")).toHaveClass("ui-glass");
      expect(getSlot(buttonElement, "overlay")).toHaveClass("ui-overlay");
      expect(getSlot(buttonElement, "label")).toHaveClass("ui-label");
      expect(getSlot(buttonElement, "leading-icon")).toHaveClass("ui-leading");
      expect(getSlot(buttonElement, "trailing-icon")).toHaveClass(
        "ui-trailing",
      );
    });

    it("keeps the content and icons on one row", () => {
      render(
        <Button
          leadingIcon={<svg />}
          trailingIcon={<svg />}
        >
          Both
        </Button>,
      );

      const base = getSlot(
        screen.getByRole("button", { name: "Both" }),
        "base",
      );

      expect(base).toHaveClass("flex-row", "flex-nowrap", "items-center");
    });

    it("omits the label slot for icon-only buttons", () => {
      render(
        <>
          <Button aria-label="Leading action" leadingIcon={<svg />} />
          <Button aria-label="Trailing action" trailingIcon={<svg />} />
        </>,
      );

      expect(
        screen
          .getByRole("button", { name: "Leading action" })
          .querySelector('[data-slot="label"]'),
      ).toBeNull();
      expect(
        screen
          .getByRole("button", { name: "Trailing action" })
          .querySelector('[data-slot="label"]'),
      ).toBeNull();
    });

    it("keeps content outside the filtered glass layer", () => {
      render(
        <Button
          leadingIcon={<svg />}
          trailingIcon={<svg />}
        >
          Layered
        </Button>,
      );

      const buttonElement = screen.getByRole("button", { name: "Layered" });
      const glass = getSlot(buttonElement, "glass");

      expect(glass).toHaveAttribute("aria-hidden", "true");
      expect(glass).toContainElement(getSlot(buttonElement, "overlay"));
      expect(glass).not.toContainElement(getSlot(buttonElement, "label"));
      expect(glass).not.toContainElement(
        getSlot(buttonElement, "leading-icon"),
      );
      expect(
        getSlot(buttonElement, "label").closest('[aria-hidden="true"]'),
      ).toBeNull();
    });
  });

  describe("base-ui props", () => {
    it("merges Tailwind classes with the themed root classes", () => {
      render(<Button className="rounded-none p-2">Merged</Button>);

      const buttonElement = screen.getByRole("button", { name: "Merged" });

      expect(buttonElement).toHaveClass("rounded-none", "p-2", "inline-flex");
      expect(buttonElement).not.toHaveClass("rounded-full", "p-0");
    });

    it("forwards inline styles to the root", () => {
      render(<Button style={{ opacity: 0.5 }}>Styled</Button>);

      expect(
        screen.getByRole("button", { name: "Styled" }),
      ).toHaveStyle({ opacity: "0.5" });
    });

    it("renders a custom element through render and nativeButton", () => {
      render(
        <Button
          nativeButton={false}
          render={<a href="/docs" />}
        >
          Docs
        </Button>,
      );

      const link = screen.getByRole("button", { name: "Docs" });

      expect(link.tagName).toBe("A");
      expect(link).toHaveAttribute("href", "/docs");
      expect(getSlot(link, "glass")).toHaveAttribute("aria-hidden", "true");
    });

    it("forwards refs to the rendered root", () => {
      const ref = createRef<HTMLButtonElement>();

      render(<Button ref={ref}>Ref</Button>);

      expect(ref.current).toBe(screen.getByRole("button", { name: "Ref" }));
    });

    it("keeps disabled buttons focusable with focusableWhenDisabled", () => {
      render(<Button disabled focusableWhenDisabled>Focusable</Button>);

      const buttonElement = screen.getByRole("button", { name: "Focusable" });

      expect(buttonElement).toHaveAttribute("aria-disabled", "true");
      expect(buttonElement).not.toBeDisabled();
    });
  });

  describe("interaction", () => {
    it("fires onClick and respects the disabled state", async () => {
      const user = userEvent.setup();
      const onClick = vi.fn();
      const { rerender } = render(<Button onClick={onClick}>Run</Button>);

      await user.click(screen.getByRole("button", { name: "Run" }));

      expect(onClick).toHaveBeenCalledTimes(1);

      rerender(<Button onClick={onClick} disabled>Run</Button>);

      const disabledButton = screen.getByRole("button", { name: "Run" });

      expect(disabledButton).toBeDisabled();

      await user.click(disabledButton);

      expect(onClick).toHaveBeenCalledTimes(1);
    });
  });
});
