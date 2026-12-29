"use client";

import {
  Popover,
  PopoverArrow,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "@xingxingmofashu/ui/react/popover";

export default function PopoverBasicDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col items-center gap-3">
      <Popover>
        <PopoverTrigger>Share</PopoverTrigger>
        <PopoverContent>
          <PopoverArrow />
          <PopoverTitle>Share this document</PopoverTitle>
          <PopoverDescription>
            Anyone with the link can view it.
          </PopoverDescription>
          <div className="mt-3 flex justify-end">
            <PopoverClose size="sm">Done</PopoverClose>
          </div>
        </PopoverContent>
      </Popover>
      <p className="text-sm text-ui-ink/70">
        Open the popover to see placement and dismissal.
      </p>
    </div>
  );
}
