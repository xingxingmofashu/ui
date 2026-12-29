"use client";

import { useState } from "react";

import {
  AlertDialog,
  AlertDialogBackdrop,
  AlertDialogClose,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@xingxingmofashu/ui/react/alert-dialog";

export default function AlertDialogBasicDemo() {
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState("Project is active.");

  return (
    <div className="flex w-full max-w-sm flex-col items-center gap-3">
      <AlertDialog
        open={open}
        onOpenChange={(next, details) => {
          setOpen(next);
          if (!next && details.returnValue === "confirm") {
            setStatus("Project deleted.");
          }
        }}
      >
        <AlertDialogTrigger>Delete project</AlertDialogTrigger>
        <AlertDialogBackdrop />
        <AlertDialogContent>
          <AlertDialogTitle>Delete this project?</AlertDialogTitle>
          <AlertDialogDescription>
            This permanently deletes the project and its deployment history.
          </AlertDialogDescription>
          <div className="mt-6 flex justify-end gap-2">
            <AlertDialogClose>Cancel</AlertDialogClose>
            <AlertDialogClose value="confirm">Delete</AlertDialogClose>
          </div>
        </AlertDialogContent>
      </AlertDialog>
      <p aria-live="polite" className="text-sm text-ui-ink/70">
        {status}
      </p>
    </div>
  );
}
