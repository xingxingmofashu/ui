import "../support/ui-sdk-dom";

import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import { Button } from "@xingxingmofashu/ui-react/button";
import {
  Dialog,
  DialogBackdrop,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
  DialogViewport,
} from "@xingxingmofashu/ui-react/dialog";

describe("v2 Dialog", () => {
  it("renders styled parts and SDK dialog semantics", () => {
    render(
      <Dialog defaultOpen>
        <DialogBackdrop className="backdrop-class" />
        <DialogViewport className="viewport-class">
          <DialogContent className="content-class" ui={{ glass: "glass-class" }}>
            <DialogTitle>Edit profile</DialogTitle>
            <DialogDescription>Update your public details.</DialogDescription>
            <DialogClose>Done</DialogClose>
          </DialogContent>
        </DialogViewport>
      </Dialog>,
    );

    const dialog = screen.getByRole("dialog");
    const backdrop = document.querySelector('[data-slot="dialog-backdrop"]')!;
    const viewport = document.querySelector('[data-slot="dialog-viewport"]')!;
    const title = screen.getByRole("heading", { name: "Edit profile" });
    const description = document.querySelector('[data-slot="dialog-description"]')!;
    const close = screen.getByRole("button", { name: "Done" });

    expect(dialog).toHaveAttribute("data-slot", "dialog-content");
    expect(dialog).toHaveAttribute("aria-labelledby", title.id);
    expect(dialog).toHaveAttribute("aria-describedby", description.id);
    expect(dialog).toHaveClass("max-w-md");
    expect(dialog.querySelector('[data-ui-slot="content"]')).toHaveClass("p-5");
    expect(dialog).toHaveClass("content-class");
    expect(dialog.querySelector('[data-ui-slot="glass"]')).toHaveClass(
      "ui-glass",
      "glass-class",
    );
    expect(dialog.querySelector('[data-ui-slot="overlay"]')).toHaveClass(
      "ui-glass-rim",
    );
    expect(backdrop).toHaveClass("backdrop-class");
    expect(viewport).toContainElement(dialog);
    expect(viewport).toHaveClass("viewport-class");
    expect(title).toHaveClass("font-semibold", "text-lg");
    expect(description).toHaveClass("opacity-85");
    expect(close).toHaveClass("rounded-full");
    expect(close.querySelector('[data-ui-slot="label"]')).toHaveTextContent("Done");
  });

  it("opens from a trigger and closes from Escape and close", async () => {
    const user = userEvent.setup();
    render(
      <Dialog>
        <DialogTrigger>Open</DialogTrigger>
        <DialogBackdrop />
        <DialogContent>
          <DialogTitle>Details</DialogTitle>
          <DialogClose>Close</DialogClose>
        </DialogContent>
      </Dialog>,
    );

    await user.click(screen.getByRole("button", { name: "Open" }));
    const dialog = await screen.findByRole("dialog");
    expect(within(dialog).getByText("Details")).toBeInTheDocument();

    await user.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());

    await user.click(screen.getByRole("button", { name: "Open" }));
    const reopened = await screen.findByRole("dialog");
    await user.click(within(reopened).getByRole("button", { name: "Close" }));
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  });

  it("renders a custom Button trigger once with its icon and label", async () => {
    const user = userEvent.setup();
    render(
      <Dialog>
        <DialogTrigger
          render={<Button trailingIcon={<svg data-testid="trailing" />} />}
        >
          Open dialog
        </DialogTrigger>
        <DialogBackdrop />
        <DialogContent>
          <DialogTitle>Custom trigger</DialogTitle>
        </DialogContent>
      </Dialog>,
    );

    const trigger = screen.getByRole("button", { name: "Open dialog" });
    expect(trigger).toHaveAttribute("data-slot", "button");
    expect(trigger.querySelectorAll('[data-ui-slot="base"]')).toHaveLength(1);
    expect(
      trigger.querySelector('[data-ui-slot="trailing-icon"]'),
    ).toContainElement(screen.getByTestId("trailing"));

    await user.click(trigger);
    expect(await screen.findByRole("dialog")).toBeInTheDocument();
  });

  it("merges className strings and ui overrides", () => {
    render(
      <Dialog defaultOpen>
        <DialogContent
          className="content-class"
          ui={{ overlay: "overlay-class" }}
        >
          <DialogTitle>Hello</DialogTitle>
        </DialogContent>
      </Dialog>,
    );

    const dialog = screen.getByRole("dialog");
    expect(dialog).toHaveClass("content-class");
    expect(dialog.querySelector('[data-ui-slot="overlay"]')).toHaveClass(
      "overlay-class",
    );
  });
});
