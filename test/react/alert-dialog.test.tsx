import "../support/ui-sdk-dom";

import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import {
  AlertDialog,
  AlertDialogBackdrop,
  AlertDialogClose,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogTitle,
  AlertDialogTrigger,
  confirm,
  createAlertDialogController,
  createConfirm,
} from "@xingxingmofashu/ui/react/alert-dialog";

describe("v2 React AlertDialog", () => {
  it("renders styled parts and SDK alertdialog semantics", () => {
    render(
      <AlertDialog defaultOpen>
        <AlertDialogBackdrop className="backdrop-class" />
        <AlertDialogContent className="content-class">
          <AlertDialogTitle>Delete this project?</AlertDialogTitle>
          <AlertDialogDescription>
            This permanently deletes the project.
          </AlertDialogDescription>
          <AlertDialogClose>Cancel</AlertDialogClose>
          <AlertDialogClose value="confirm">Delete</AlertDialogClose>
        </AlertDialogContent>
      </AlertDialog>,
    );

    const dialog = screen.getByRole("alertdialog");
    const backdrop = document.querySelector(
      '[data-slot="alert-dialog-backdrop"]',
    )!;
    const title = screen.getByRole("heading", {
      name: "Delete this project?",
    });
    const description = document.querySelector(
      '[data-slot="alert-dialog-description"]',
    )!;
    const cancel = screen.getByRole("button", { name: "Cancel" });

    expect(dialog).toHaveAttribute("data-slot", "alert-dialog-content");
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
    expect(description).toHaveAttribute(
      "data-slot",
      "alert-dialog-description",
    );
    expect(cancel).toHaveTextContent("Cancel");
  });

  it("opens from a trigger and closes from a close button", async () => {
    const user = userEvent.setup();
    render(
      <AlertDialog>
        <AlertDialogTrigger>Delete project</AlertDialogTrigger>
        <AlertDialogBackdrop />
        <AlertDialogContent>
          <AlertDialogTitle>Confirm deletion</AlertDialogTitle>
          <AlertDialogClose>Cancel</AlertDialogClose>
        </AlertDialogContent>
      </AlertDialog>,
    );

    await user.click(screen.getByRole("button", { name: "Delete project" }));
    const dialog = await screen.findByRole("alertdialog");
    expect(within(dialog).getByText("Confirm deletion")).toBeInTheDocument();

    await user.click(within(dialog).getByRole("button", { name: "Cancel" }));
    await waitFor(() => expect(screen.queryByRole("alertdialog")).toBeNull());
  });

  it("exports confirm helpers", () => {
    expect(typeof confirm).toBe("function");
    expect(typeof createConfirm).toBe("function");
    expect(typeof createAlertDialogController).toBe("function");
  });
});
