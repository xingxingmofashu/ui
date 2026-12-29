"use client";

import {
  Tooltip,
  TooltipArrow,
  TooltipContent,
  TooltipShortcut,
  TooltipTrigger,
} from "@xingxingmofashu/ui/react/tooltip";

export default function TooltipBasicDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col items-center gap-3">
      <Tooltip shortcut="mod+k">
        <TooltipTrigger>Save changes</TooltipTrigger>
        <TooltipContent>
          <TooltipArrow />
          Save changes
          <TooltipShortcut />
        </TooltipContent>
      </Tooltip>
      <p className="text-sm text-ui-ink/70">
        Hover or focus the button to show the tooltip.
      </p>
    </div>
  );
}
