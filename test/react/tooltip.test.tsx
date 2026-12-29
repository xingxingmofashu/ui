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
    expect(tooltip).toHaveClass(
      "rounded-full",
      "bg-ui-ink",
      "text-ui-surface",
      "content-class",
    );
    expect(tooltip.querySelector('[data-ui-slot="content"]')).toBeNull();
    expect(screen.getByTestId("arrow")).toHaveClass("rotate-45", "bg-ui-ink");
    expect(trigger).toHaveAttribute("data-slot", "tooltip-trigger");
    expect(trigger).toHaveClass("rounded-full");
    expect(
      trigger.querySelector('[data-ui-slot="label"]'),
    ).toHaveTextContent("Add to library");
    expect(tooltip).toHaveTextContent("Add to library");
    expect(
      tooltip.querySelector('[data-slot="tooltip-shortcut"]'),
    ).toBeTruthy();
    expect(typeof createTooltipController).toBe("function");
  });
});
