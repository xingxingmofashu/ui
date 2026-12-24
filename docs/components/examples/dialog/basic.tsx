"use client";

import { Settings } from "lucide-react";

import { Button } from "@xingxingmofashu/ui-react/button";
import {
  Dialog,
  DialogBackdrop,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@xingxingmofashu/ui-react/dialog";

export default function DialogBasicDemo() {
  return (
    <Dialog>
      <DialogTrigger render={<Button leadingIcon={<Settings />} />}>
        Open settings
      </DialogTrigger>
      <DialogBackdrop />
      <DialogContent>
        <DialogTitle>Workspace settings</DialogTitle>
        <DialogDescription>
          Choose how your workspace behaves for everyone on the team.
        </DialogDescription>
        <div className="mt-6 flex justify-end gap-2">
          <DialogClose>Done</DialogClose>
        </div>
      </DialogContent>
    </Dialog>
  );
}
