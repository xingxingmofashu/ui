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
        <TooltipTrigger size="sm">
          Add to library
        </TooltipTrigger>
        <TooltipContent className="content-class" ui={{ glass: "glass-class" }}>
          <TooltipArrow data-testid="arrow" />
          Add to library
          <TooltipShortcut />
        </TooltipContent>
      </Tooltip>,
    );

    const tooltip = screen.getByRole("tooltip");
    const trigger = screen.getByRole("button", { name: /Add to library/ });
    expect(tooltip).toHaveAttribute("data-slot", "tooltip-content");
    expect(tooltip).toHaveClass("rounded-full", "content-class");
    expect(tooltip.querySelector('[data-ui-slot="glass"]')).toHaveClass(
      "ui-glass",
      "glass-class",
    );
    expect(tooltip.querySelector('[data-ui-slot="overlay"]')).toHaveClass(
      "ui-glass-rim",
    );
    expect(tooltip.querySelector('[data-ui-slot="content"]')).toHaveClass(
      "px-3",
      "py-1.5",
    );
    expect(screen.getByTestId("arrow")).toHaveClass("rotate-45");
    expect(trigger).toHaveAttribute("data-slot", "tooltip-trigger");
    expect(trigger).toHaveClass("rounded-full");
    expect(
      trigger.querySelector('[data-ui-slot="label"]'),
    ).toHaveTextContent("Add to library");
    expect(
      tooltip.querySelector('[data-ui-slot="content"]'),
    ).toHaveTextContent("Add to library");
    expect(
      tooltip.querySelector('[data-slot="tooltip-shortcut"]'),
    ).toBeTruthy();
    expect(typeof createTooltipController).toBe("function");
  });
});
