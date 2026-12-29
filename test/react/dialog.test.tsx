import "../support/ui-sdk-dom";

import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import { Button } from "@xingxingmofashu/ui/react/button";
import {
  Dialog,
  DialogBackdrop,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
  DialogViewport,
} from "@xingxingmofashu/ui/react/dialog";

describe("v2 Dialog", () => {
  it("renders styled parts and SDK dialog semantics", () => {
    render(
      <Dialog defaultOpen>
        <DialogBackdrop className="backdrop-class" />
        <DialogViewport className="viewport-class">
          <DialogContent className="content-class">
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
    expect(dialog).toHaveClass("content-class");
    expect(dialog.querySelector('[data-ui-slot="glass"]')).toHaveClass(
      "ui-glass",
    );
    expect(dialog.querySelector('[data-ui-slot="overlay"]')).toHaveClass(
      "ui-glass-rim",
    );
    expect(backdrop).toHaveClass("backdrop-class");
    expect(viewport).toContainElement(dialog);
    expect(viewport).toHaveClass("viewport-class");
    expect(description).toHaveAttribute("data-slot", "dialog-description");
    expect(close).toHaveTextContent("Done");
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
        <DialogTrigger render={<Button />}>Open dialog</DialogTrigger>
        <DialogBackdrop />
        <DialogContent>
          <DialogTitle>Custom trigger</DialogTitle>
        </DialogContent>
      </Dialog>,
    );

    const trigger = screen.getByRole("button", { name: "Open dialog" });
    expect(trigger).toHaveAttribute("data-slot", "button");
    expect(trigger).toHaveTextContent("Open dialog");

    await user.click(trigger);
    expect(await screen.findByRole("dialog")).toBeInTheDocument();
  });

  it("merges className strings into the dialog content", () => {
    render(
      <Dialog defaultOpen>
        <DialogContent className="content-class">
          <DialogTitle>Hello</DialogTitle>
        </DialogContent>
      </Dialog>,
    );

    const dialog = screen.getByRole("dialog");
    expect(dialog).toHaveClass("content-class");
    expect(dialog.querySelector('[data-ui-slot="overlay"]')).toHaveClass(
      "ui-glass-rim",
    );
  });
});
