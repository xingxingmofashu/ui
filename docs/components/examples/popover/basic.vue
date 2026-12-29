<script setup lang="ts">
import {
  Popover,
  PopoverArrow,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "@xingxingmofashu/ui/vue/popover";
</script>

<template>
  <div class="flex w-full max-w-sm flex-col items-center gap-3">
    <Popover>
      <PopoverTrigger>Share</PopoverTrigger>
      <PopoverContent>
        <PopoverArrow />
        <PopoverTitle>Share this document</PopoverTitle>
        <PopoverDescription>
          Anyone with the link can view it.
        </PopoverDescription>
        <div class="mt-3 flex justify-end">
          <PopoverClose size="sm">Done</PopoverClose>
        </div>
      </PopoverContent>
    </Popover>
    <p class="text-sm text-ui-ink/70">
      Open the popover to see placement and dismissal.
    </p>
  </div>
</template>
