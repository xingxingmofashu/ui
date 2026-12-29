<script setup lang="ts">
import {
  Tooltip,
  TooltipArrow,
  TooltipContent,
  TooltipShortcut,
  TooltipTrigger,
} from "@xingxingmofashu/ui/vue/tooltip";
</script>

<template>
  <div class="flex w-full max-w-sm flex-col items-center gap-3">
    <Tooltip shortcut="mod+k">
      <TooltipTrigger>Save changes</TooltipTrigger>
      <TooltipContent>
        <TooltipArrow />
        Save changes
        <TooltipShortcut />
      </TooltipContent>
    </Tooltip>
    <p class="text-sm text-ui-ink/70">
      Hover or focus the button to show the tooltip.
    </p>
  </div>
</template>
