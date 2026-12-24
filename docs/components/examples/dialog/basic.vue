<script setup lang="ts">
import { Button } from "@xingxingmofashu/ui/vue/button";
import {
  Dialog,
  DialogBackdrop,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@xingxingmofashu/ui/vue/dialog";
</script>

<template>
  <Dialog>
    <DialogTrigger>
      <template #render="{ props }">
        <Button v-bind="props" size="sm">Open settings</Button>
      </template>
    </DialogTrigger>
    <DialogBackdrop />
    <DialogContent>
      <DialogTitle>Workspace settings</DialogTitle>
      <DialogDescription>
        Choose how your workspace behaves for everyone on the team.
      </DialogDescription>
      <div class="mt-6 flex justify-end gap-2">
        <DialogClose>Done</DialogClose>
      </div>
    </DialogContent>
  </Dialog>
</template>
