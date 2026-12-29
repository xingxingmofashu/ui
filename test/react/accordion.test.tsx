import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import {
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "@xingxingmofashu/ui/react/accordion";

function BasicAccordion({ multiple }: { multiple?: boolean }) {
  return (
    <Accordion defaultValue={["shipping"]} multiple={multiple}>
      <AccordionItem value="shipping">
        <AccordionHeader>
          <AccordionTrigger>Shipping</AccordionTrigger>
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
    const { container } = render(<BasicAccordion />);

    const root = container.querySelector('[data-slot="accordion"]')!;
    expect(root.querySelector('[data-ui-slot="glass"]')).toHaveClass("ui-glass");
    expect(root.querySelector('[data-ui-slot="overlay"]')).toHaveClass(
      "ui-glass-rim",
    );

    const trigger = screen.getByRole("button", { name: "Shipping" });
    expect(trigger).toHaveAttribute("data-slot", "accordion-trigger");
    expect(trigger).toHaveAttribute("data-open");

    const heading = screen.getByRole("heading", { name: "Shipping" });
    expect(heading.tagName).toBe("H3");
    expect(heading).toHaveAttribute("data-slot", "accordion-header");

    const panel = container.querySelector('[data-slot="accordion-panel"]')!;
    expect(panel).toHaveTextContent("Arrives in five days.");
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

  it("merges className strings into the accordion root", () => {
    render(<Accordion className="root-class" />);

    const root = document.querySelector('[data-slot="accordion"]')!;
    expect(root).toHaveClass("root-class");
  });
});
