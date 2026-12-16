import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createRef, useState } from "react";
import { describe, expect, it, vi } from "vitest";

import { Field } from "../../src/components/field";
import { Fieldset } from "../../src/components/fieldset";
import { NumberField } from "../../src/components/number-field";
import theme from "../../src/theme/number-field";

function getSlot(element: Element, slot: string) {
  const node = element.querySelector<HTMLElement>(`[data-slot="${slot}"]`);

  if (!node) {
    throw new Error(`NumberField slot "${slot}" was not rendered.`);
  }

  return node;
}

function getRoot(input: HTMLElement) {
  const root = input.closest<HTMLElement>('[data-slot="root"]');

  if (!root) {
    throw new Error("NumberField root was not rendered.");
  }

  return root;
}

function ControlledNumberField() {
  const [value, setValue] = useState<number | null>(10);

  return (
    <>
      <NumberField
        aria-label="Quantity"
        value={value}
        onValueChange={setValue}
        min={0}
        max={20}
      />
      <output data-testid="value">{value ?? "empty"}</output>
    </>
  );
}

describe("NumberField", () => {
  describe("accessible names", () => {
    it("associates a Field label and description", () => {
      render(
        <Field label="Seats" description="Choose between 1 and 5 seats.">
          <NumberField defaultValue={2} min={1} max={5} />
        </Field>,
      );

      const input = screen.getByRole("textbox", { name: "Seats" });

      expect(input).toHaveAccessibleDescription("Choose between 1 and 5 seats.");
      expect(input).toHaveAttribute("aria-roledescription", "Number field");
      expect(input).toHaveAttribute("inputmode", "numeric");
    });

    it("supports aria-label and aria-describedby", () => {
      render(
        <>
          <span id="quantity-help">Between 1 and 5.</span>
          <NumberField
            aria-label="Quantity"
            aria-describedby="quantity-help"
            defaultValue={3}
          />
        </>,
      );

      const input = screen.getByRole("textbox", { name: "Quantity" });

      expect(input).toHaveAccessibleDescription("Between 1 and 5.");
    });

    it("supports aria-labelledby", () => {
      render(
        <>
          <span id="quantity-label">Quantity</span>
          <NumberField aria-labelledby="quantity-label" />
        </>,
      );

      expect(
        screen.getByRole("textbox", { name: "Quantity" }),
      ).toBeInTheDocument();
    });

    it("links validation errors from Field", () => {
      render(
        <Field label="Seats" error="At least one seat is required.">
          <NumberField defaultValue={0} />
        </Field>,
      );

      const input = screen.getByRole("textbox", { name: "Seats" });

      expect(input).toHaveAttribute("aria-invalid", "true");
      expect(input).toHaveAccessibleDescription(
        "At least one seat is required.",
      );
    });
  });

  describe("structure", () => {
    it("renders the root, control, glass, overlay, buttons, and input slots", () => {
      render(<NumberField aria-label="Quantity" defaultValue={1} />);

      const input = screen.getByRole("textbox", { name: "Quantity" });
      const root = getRoot(input);
      const decrement = screen.getByRole("button", { name: "Decrease" });
      const increment = screen.getByRole("button", { name: "Increase" });

      expect(root).toHaveAttribute("data-slot", "root");
      expect(getSlot(root, "control")).toHaveAttribute("data-slot", "control");
      expect(getSlot(root, "glass")).toHaveAttribute("aria-hidden", "true");
      expect(getSlot(root, "overlay")).toHaveAttribute("aria-hidden", "true");
      expect(decrement).toHaveAttribute("data-slot", "decrement");
      expect(increment).toHaveAttribute("data-slot", "increment");
      expect(decrement).toHaveAttribute("type", "button");
      expect(increment).toHaveAttribute("type", "button");
      expect(decrement.querySelector("svg")).toHaveAttribute(
        "aria-hidden",
        "true",
      );
      expect(increment.querySelector("svg")).toHaveAttribute(
        "aria-hidden",
        "true",
      );
      expect(input).toHaveAttribute("data-slot", "input");
    });

    it("supports custom button labels", () => {
      render(
        <NumberField decrementLabel="Subtract one" incrementLabel="Add one" />,
      );

      expect(
        screen.getByRole("button", { name: "Subtract one" }),
      ).toBeInTheDocument();
      expect(
        screen.getByRole("button", { name: "Add one" }),
      ).toBeInTheDocument();
    });

    it("forwards refs to the root element", () => {
      const ref = createRef<HTMLDivElement>();

      render(<NumberField ref={ref} aria-label="Quantity" />);

      expect(ref.current).toHaveAttribute("data-slot", "root");
    });
  });

  describe("value management", () => {
    it("increments and decrements with the buttons", async () => {
      const user = userEvent.setup();
      const onValueChange = vi.fn();

      render(
        <NumberField
          aria-label="Quantity"
          defaultValue={1}
          onValueChange={onValueChange}
        />,
      );

      const input = screen.getByRole("textbox", { name: "Quantity" });

      expect(input).toHaveValue("1");

      await user.click(screen.getByRole("button", { name: "Increase" }));

      expect(input).toHaveValue("2");
      expect(onValueChange).toHaveBeenLastCalledWith(
        2,
        expect.objectContaining({ reason: "increment-press" }),
      );

      await user.click(screen.getByRole("button", { name: "Decrease" }));

      expect(input).toHaveValue("1");
      expect(onValueChange).toHaveBeenLastCalledWith(
        1,
        expect.objectContaining({ reason: "decrement-press" }),
      );
    });

    it("supports controlled values", async () => {
      const user = userEvent.setup();

      render(<ControlledNumberField />);

      await user.click(screen.getByRole("button", { name: "Increase" }));

      expect(screen.getByRole("textbox", { name: "Quantity" })).toHaveValue(
        "11",
      );
      expect(screen.getByTestId("value")).toHaveTextContent("11");
    });

    it("respects min and max bounds", async () => {
      const user = userEvent.setup();

      render(
        <NumberField aria-label="Quantity" min={0} max={1} defaultValue={0} />,
      );

      const input = screen.getByRole("textbox", { name: "Quantity" });
      const decrement = screen.getByRole("button", { name: "Decrease" });
      const increment = screen.getByRole("button", { name: "Increase" });

      expect(decrement).toBeDisabled();

      await user.click(increment);

      expect(input).toHaveValue("1");
      expect(increment).toBeDisabled();
      expect(decrement).not.toBeDisabled();
    });

    it("supports keyboard stepping and bounds", async () => {
      const user = userEvent.setup();

      render(
        <NumberField
          aria-label="Quantity"
          defaultValue={5}
          min={0}
          max={10}
          step={2}
        />,
      );

      const input = screen.getByRole("textbox", { name: "Quantity" });

      await user.click(input);
      await user.keyboard("{ArrowUp}");

      expect(input).toHaveValue("7");

      await user.keyboard("{ArrowDown}");

      expect(input).toHaveValue("5");

      await user.keyboard("{Home}");

      expect(input).toHaveValue("0");

      await user.keyboard("{End}");

      expect(input).toHaveValue("10");
    });

    it("supports direct typing", async () => {
      const user = userEvent.setup();
      const onValueChange = vi.fn();

      render(
        <NumberField aria-label="Quantity" onValueChange={onValueChange} />,
      );

      const input = screen.getByRole("textbox", { name: "Quantity" });

      await user.type(input, "42");

      expect(input).toHaveValue("42");
      expect(onValueChange).toHaveBeenLastCalledWith(
        42,
        expect.objectContaining({ reason: "input-change" }),
      );
    });

    it("formats values with Intl options and locale", () => {
      render(
        <NumberField
          aria-label="Budget"
          defaultValue={1200}
          locale="en-US"
          format={{ style: "currency", currency: "USD", maximumFractionDigits: 0 }}
        />,
      );

      expect(screen.getByRole("textbox", { name: "Budget" })).toHaveValue(
        "$1,200",
      );
    });

    it("submits its value through a named form field", () => {
      render(
        <form data-testid="form">
          <NumberField aria-label="Quantity" name="quantity" defaultValue={3} />
        </form>,
      );

      const form = screen.getByTestId("form") as HTMLFormElement;

      expect(new FormData(form).get("quantity")).toBe("3");
    });
  });

  describe("disabled and read-only states", () => {
    it("disables controls through Field", () => {
      render(
        <Field label="Seats" disabled>
          <NumberField defaultValue={5} />
        </Field>,
      );

      const input = screen.getByRole("textbox", { name: "Seats" });
      const root = getRoot(input);

      expect(input).toBeDisabled();
      expect(root).toHaveAttribute("data-disabled");
      expect(screen.getByRole("button", { name: "Decrease" })).toBeDisabled();
      expect(screen.getByRole("button", { name: "Increase" })).toBeDisabled();
    });

    it("disables controls through Fieldset", () => {
      render(
        <Fieldset legend="Limits" disabled>
          <Field label="Seats">
            <NumberField defaultValue={5} />
          </Field>
        </Fieldset>,
      );

      const input = screen.getByRole("textbox", { name: "Seats" });

      expect(input).toBeDisabled();
      expect(screen.getByRole("button", { name: "Increase" })).toBeDisabled();
    });

    it("prevents changes when read-only", async () => {
      const user = userEvent.setup();

      render(<NumberField aria-label="Quantity" readOnly defaultValue={5} />);

      const input = screen.getByRole("textbox", { name: "Quantity" });

      expect(input).toHaveAttribute("readonly");
      await user.click(screen.getByRole("button", { name: "Increase" }));
      expect(input).toHaveValue("5");
    });
  });

  describe("sizes and styling", () => {
    it.each([
      ["xs", "text-xs", "[--ui-number-field-height:28px]"],
      ["sm", "text-xs", "[--ui-number-field-height:32px]"],
      ["md", "text-sm", "[--ui-number-field-height:36px]"],
      ["lg", "text-sm", "[--ui-number-field-height:40px]"],
      ["xl", "text-base", "[--ui-number-field-height:44px]"],
    ] as const)("applies the %s size", (size, textClass, heightClass) => {
      render(<NumberField aria-label="Quantity" size={size} />);

      const input = screen.getByRole("textbox", { name: "Quantity" });
      const root = getRoot(input);

      expect(root).toHaveClass(textClass);
      expect(getSlot(root, "control")).toHaveClass(heightClass);
    });

    it("merges className, style, and ui slot classes", () => {
      const ui = {
        root: "custom-root",
        control: "custom-control",
        glass: "custom-glass",
        overlay: "custom-overlay",
        decrement: "custom-decrement",
        input: "custom-input",
        increment: "custom-increment",
      };

      render(
        <NumberField
          aria-label="Quantity"
          className="layout-root"
          style={{ maxWidth: 180 }}
          ui={ui}
        />,
      );

      const input = screen.getByRole("textbox", { name: "Quantity" });
      const root = getRoot(input);

      expect(root).toHaveClass("layout-root", "custom-root");
      expect(root).toHaveStyle({ maxWidth: "180px" });

      for (const [slot, className] of Object.entries(ui)) {
        if (slot !== "root") {
          expect(getSlot(root, slot)).toHaveClass(className);
        }
      }
    });

    it("exposes the expected theme slots", () => {
      const styles = theme();
      const slots = Object.keys(styles).filter(
        (slot) => slot !== "base" || styles.base(),
      );

      expect(slots.sort()).toEqual([
        "control",
        "decrement",
        "glass",
        "increment",
        "input",
        "overlay",
        "root",
      ]);
    });
  });
});
