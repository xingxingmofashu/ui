<script setup lang="ts">
import { ref } from "vue";

import {
  AlertDialog,
  AlertDialogBackdrop,
  AlertDialogClose,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@xingxingmofashu/ui/vue/alert-dialog";

const open = ref(false);
const status = ref("Project is active.");

function onOpenChange(
  next: boolean,
  details?: { returnValue?: string },
) {
  if (!next && details?.returnValue === "confirm") {
    status.value = "Project deleted.";
  }
}
</script>

<template>
  <div class="flex w-full max-w-sm flex-col items-center gap-3">
    <AlertDialog v-model:open="open" @open-change="onOpenChange">
      <AlertDialogTrigger>Delete project</AlertDialogTrigger>
      <AlertDialogBackdrop />
      <AlertDialogContent>
        <AlertDialogTitle>Delete this project?</AlertDialogTitle>
        <AlertDialogDescription>
          This permanently deletes the project and its deployment history.
        </AlertDialogDescription>
        <div class="mt-6 flex justify-end gap-2">
          <AlertDialogClose>Cancel</AlertDialogClose>
          <AlertDialogClose value="confirm">Delete</AlertDialogClose>
        </div>
      </AlertDialogContent>
    </AlertDialog>
    <p aria-live="polite" class="text-sm text-ui-ink/70">
      {{ status }}
    </p>
  </div>
</template>
