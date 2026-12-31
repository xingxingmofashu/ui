<script setup lang="ts">
import {
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "@xingxingmofashu/ui/vue/accordion";
import { ChevronDownIcon } from "@lucide/vue";

const items = [
  {
    value: "shipping",
    title: "How long does shipping take?",
    content: "Standard shipping takes 3-5 business days.",
  },
  {
    value: "returns",
    title: "What is your return policy?",
    content: "Return any item within 30 days of delivery.",
  },
];
</script>

<template>
  <Accordion class="w-full max-w-md" :default-value="['shipping']">
    <AccordionItem v-for="item in items" :key="item.value" :value="item.value">
      <AccordionHeader>
        <AccordionTrigger>
          {{ item.title }}
          <ChevronDownIcon aria-hidden="true" />
        </AccordionTrigger>
      </AccordionHeader>
      <AccordionPanel>{{ item.content }}</AccordionPanel>
    </AccordionItem>
  </Accordion>
</template>
