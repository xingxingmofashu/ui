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
  <main class="mx-auto flex min-h-screen w-full max-w-2xl flex-col gap-8 px-6 py-16 text-ui-ink">
    <header class="flex flex-col gap-2">
      <span class="text-xs font-medium uppercase tracking-[0.18em] text-ui-ink/50">
        Vue playground
      </span>
      <h1 class="text-3xl font-semibold tracking-tight">@xingxingmofashu/ui</h1>
    </header>

    <section class="flex flex-wrap items-center gap-3">
      <Button @click="count += 1">Clicked {{ count }}</Button>

      <Dialog>
        <DialogTrigger>Open dialog</DialogTrigger>
        <DialogBackdrop />
        <DialogContent>
          <DialogTitle>Vue dialog</DialogTitle>
          <DialogDescription>
            Built from the exported Dialog parts and UI SDK behaviors.
          </DialogDescription>
          <div class="mt-6 flex justify-end">
            <DialogClose>Done</DialogClose>
          </div>
        </DialogContent>
      </Dialog>
    </section>

    <Accordion :default-value="['shipping']" class="w-full">
      <AccordionItem value="shipping">
        <AccordionHeader>
          <AccordionTrigger>How long does shipping take?</AccordionTrigger>
        </AccordionHeader>
        <AccordionPanel>Standard shipping takes 3-5 business days.</AccordionPanel>
      </AccordionItem>
      <AccordionItem value="returns">
        <AccordionHeader>
          <AccordionTrigger>What is your return policy?</AccordionTrigger>
        </AccordionHeader>
        <AccordionPanel>Return any item within 30 days of delivery.</AccordionPanel>
      </AccordionItem>
    </Accordion>
  </main>
</template>
