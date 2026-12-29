import "../support/ui-sdk-dom";

import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import {
  Popover,
  PopoverArrow,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
  createPopoverController,
} from "@xingxingmofashu/ui/react/popover";

describe("v2 React Popover", () => {
  it("renders styled popover parts", () => {
    render(
      <Popover defaultOpen>
        <PopoverTrigger>Share</PopoverTrigger>
        <PopoverContent className="content-class">
          <PopoverArrow data-testid="arrow" />
          <PopoverTitle>Share this document</PopoverTitle>
          <PopoverDescription>
            Anyone with the link can view it.
          </PopoverDescription>
          <PopoverClose>Done</PopoverClose>
        </PopoverContent>
      </Popover>,
    );

    const dialog = screen.getByRole("dialog");
    const title = screen.getByRole("heading", { name: "Share this document" });
    const description = document.querySelector(
      '[data-slot="popover-description"]',
    )!;
    const close = screen.getByRole("button", { name: "Done" });

    expect(dialog).toHaveAttribute("data-slot", "popover-content");
    expect(dialog).toHaveClass("content-class");
    expect(dialog).toHaveAttribute("aria-labelledby", title.id);
    expect(dialog).toHaveAttribute("aria-describedby", description.id);
    expect(dialog.querySelector('[data-ui-slot="glass"]')).toHaveClass(
      "ui-glass",
    );
    expect(dialog.querySelector('[data-ui-slot="overlay"]')).toHaveClass(
      "ui-glass-rim",
    );
    expect(description).toHaveAttribute("data-slot", "popover-description");
    expect(screen.getByTestId("arrow")).toHaveClass(
      "before:border-t-ui-glass-border",
      "after:border-t-ui-glass-overlay-surface",
    );
    expect(close).toHaveTextContent("Done");
  });

  it("opens from a trigger and closes from a close button", async () => {
    const user = userEvent.setup();
    render(
      <Popover>
        <PopoverTrigger>Open popover</PopoverTrigger>
        <PopoverContent>
          <PopoverTitle>Details</PopoverTitle>
          <PopoverClose>Close</PopoverClose>
        </PopoverContent>
      </Popover>,
    );

    await user.click(screen.getByRole("button", { name: "Open popover" }));
    const dialog = await screen.findByRole("dialog");
    await user.click(within(dialog).getByRole("button", { name: "Close" }));
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
    expect(typeof createPopoverController).toBe("function");
  });
});
