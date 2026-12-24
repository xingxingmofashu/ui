<script setup lang="ts">
import { ref } from "vue";

import {
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "@xingxingmofashu/ui/vue/accordion";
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

const count = ref(0);
</script>

<template>
  <section
    data-testid="repl-welcome"
    class="flex w-full max-w-2xl flex-col gap-6 rounded-[2rem] border border-ui-glass-border bg-ui-surface p-6 text-ui-ink shadow-2xl"
  >
    <div class="flex flex-wrap items-center gap-3">
      <Button @click="count += 1">Add one</Button>
      <span aria-live="polite" class="text-sm text-ui-ink/70">
        Clicked {{ count }} {{ count === 1 ? "time" : "times" }}
      </span>
      <Dialog>
        <DialogTrigger>
          <template #render="{ props }">
            <Button v-bind="props">Open dialog</Button>
          </template>
        </DialogTrigger>
        <DialogBackdrop />
        <DialogContent>
          <DialogTitle>Workspace settings</DialogTitle>
          <DialogDescription>
            Edit the code on the left and the preview updates as you type.
          </DialogDescription>
          <div class="mt-6 flex justify-end">
            <DialogClose>Done</DialogClose>
          </div>
        </DialogContent>
      </Dialog>
    </div>

    <Accordion :default-value="['shipping']">
      <AccordionItem value="shipping">
        <AccordionHeader>
          <AccordionTrigger>How long does shipping take?</AccordionTrigger>
        </AccordionHeader>
        <AccordionPanel>
          Standard shipping takes 3-5 business days.
        </AccordionPanel>
      </AccordionItem>
      <AccordionItem value="returns">
        <AccordionHeader>
          <AccordionTrigger>What is your return policy?</AccordionTrigger>
        </AccordionHeader>
        <AccordionPanel>
          Return any item within 30 days of delivery.
        </AccordionPanel>
      </AccordionItem>
    </Accordion>
  </section>
</template>
