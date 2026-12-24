<script setup lang="ts">
import { computed } from "vue";

import { icons, type IconName } from "./icons";

const props = defineProps<{
  name: IconName;
  class?: string;
}>();

const markup = computed(() => icons[props.name]);
</script>

<template>
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="2"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
    :class="props.class"
    v-html="markup"
  />
</template>
