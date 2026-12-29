import "../support/ui-sdk-dom";

import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import {
  Tooltip,
  TooltipArrow,
  TooltipContent,
  TooltipShortcut,
  TooltipTrigger,
  createTooltipController,
} from "@xingxingmofashu/ui/react/tooltip";

describe("v2 React Tooltip", () => {
  it("renders styled trigger, content, arrow, and shortcut", () => {
    render(
      <Tooltip defaultOpen shortcut="mod+k">
        <TooltipTrigger>Add to library</TooltipTrigger>
        <TooltipContent className="content-class">
          <TooltipArrow data-testid="arrow" />
          Add to library
          <TooltipShortcut />
        </TooltipContent>
      </Tooltip>,
    );

    const tooltip = screen.getByRole("tooltip");
    const trigger = screen.getByRole("button", { name: /Add to library/ });
    expect(tooltip).toHaveAttribute("data-slot", "tooltip-content");
    expect(tooltip).toHaveClass("text-ui-ink", "content-class");
    expect(tooltip.querySelector('[data-ui-slot="glass"]')).toHaveClass(
      "ui-glass",
      "ui-glass-overlay",
    );
    expect(tooltip.querySelector('[data-ui-slot="overlay"]')).toHaveClass(
      "ui-glass-rim",
    );
    expect(screen.getByTestId("arrow")).toHaveClass(
      "border-ui-glass-border",
      "bg-ui-glass-overlay-surface",
    );
    expect(trigger).toHaveAttribute("data-slot", "tooltip-trigger");
    expect(trigger).toHaveTextContent("Add to library");
    expect(tooltip).toHaveTextContent("Add to library");
    expect(
      tooltip.querySelector('[data-slot="tooltip-shortcut"]'),
    ).toBeTruthy();
    expect(typeof createTooltipController).toBe("function");
  });
});
