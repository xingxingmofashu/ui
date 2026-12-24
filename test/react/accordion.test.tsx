import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import {
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "../../src/react/accordion";

function BasicAccordion({
  multiple,
  size,
  indicator,
  ui,
}: {
  multiple?: boolean;
  size?: "sm" | "md";
  indicator?: React.ReactNode | false;
  ui?: { indicator?: string; indicatorIcon?: string };
}) {
  return (
    <Accordion
      defaultValue={["shipping"]}
      multiple={multiple}
      size={size}
      ui={{ glass: "custom-glass", overlay: "custom-overlay" }}
    >
      <AccordionItem value="shipping">
        <AccordionHeader>
          <AccordionTrigger indicator={indicator} ui={ui}>
            Shipping
          </AccordionTrigger>
        </AccordionHeader>
        <AccordionPanel>Arrives in five days.</AccordionPanel>
      </AccordionItem>
      <AccordionItem value="returns">
        <AccordionHeader>
          <AccordionTrigger>Returns</AccordionTrigger>
        </AccordionHeader>
        <AccordionPanel>Return within 30 days.</AccordionPanel>
      </AccordionItem>
    </Accordion>
  );
}

describe("v2 Accordion", () => {
  it("renders UI SDK accordion parts with theme classes and decoration", () => {
    const { container } = render(<BasicAccordion size="sm" />);

    const root = container.querySelector('[data-slot="accordion"]')!;
    expect(root).toHaveClass("rounded-[1.5rem]");
    expect(root).toHaveClass("[--ui-accordion-trigger-height:40px]");
    expect(root.querySelector('[data-ui-slot="glass"]')).toHaveClass(
      "custom-glass",
    );
    expect(root.querySelector('[data-ui-slot="overlay"]')).toHaveClass(
      "custom-overlay",
    );

    const trigger = screen.getByRole("button", { name: "Shipping" });
    expect(trigger).toHaveAttribute("data-slot", "accordion-trigger");
    expect(trigger).toHaveAttribute("data-open");
    expect(trigger).toHaveClass("data-[open]:text-ui-ink-active");

    const heading = screen.getByRole("heading", { name: "Shipping" });
    expect(heading.tagName).toBe("H3");
    expect(heading).toHaveAttribute("data-slot", "accordion-header");

    const panel = container.querySelector('[data-slot="accordion-panel"]')!;
    expect(panel).toHaveTextContent("Arrives in five days.");
    expect(panel).toHaveClass("h-[var(--accordion-panel-height)]");
  });

  it("opens and closes through the SDK behavior", async () => {
    const user = userEvent.setup();
    render(<BasicAccordion />);

    const shipping = screen.getByRole("button", { name: "Shipping" });
    const returns = screen.getByRole("button", { name: "Returns" });

    await user.click(returns);
    expect(returns).toHaveAttribute("data-open");
    expect(shipping).not.toHaveAttribute("data-open");

    await user.click(returns);
    expect(returns).not.toHaveAttribute("data-open");
  });

  it("renders the default indicator and supports indicator/ui overrides", () => {
    const { rerender } = render(<BasicAccordion />);
    const trigger = screen.getByRole("button", { name: "Shipping" });
    expect(trigger.querySelector('[data-ui-slot="indicator"]')).toBeTruthy();

    rerender(<BasicAccordion indicator={false} />);
    expect(
      screen
        .getByRole("button", { name: "Shipping" })
        .querySelector('[data-ui-slot="indicator"]'),
    ).toBeNull();

    rerender(
      <BasicAccordion
        indicator={<span data-testid="custom-indicator">!</span>}
        ui={{ indicator: "indicator-class", indicatorIcon: "icon-class" }}
      />,
    );
    const custom = screen.getByRole("button", { name: "Shipping" });
    expect(custom.querySelector('[data-ui-slot="indicator"]')).toHaveClass(
      "indicator-class",
    );
    expect(custom.querySelector('[data-testid="custom-indicator"]')).toBeTruthy();
  });

  it("merges state-based class names", () => {
    render(
      <Accordion
        className={(state) => (state.disabled ? "root-disabled" : "root-open")}
        disabled
      />,
    );

    const root = document.querySelector('[data-slot="accordion"]')!;
    expect(root).toHaveClass("root-disabled");
  });
});
