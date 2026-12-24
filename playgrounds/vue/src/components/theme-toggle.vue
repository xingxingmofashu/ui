<script setup lang="ts">
import ReplIcon from "./repl-icon.vue";

const props = defineProps<{
  theme: "light" | "dark";
}>();

const emit = defineEmits<{
  toggle: [];
}>();
</script>

<template>
  <button
    type="button"
    aria-label="Color theme"
    class="inline-flex size-9 items-center justify-center rounded-full border border-pg-line text-pg-muted transition-colors hover:bg-pg-line/40 hover:text-pg-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ui-glass-focus"
    @click="emit('toggle')"
  >
    <ReplIcon
      :name="props.theme === 'dark' ? 'sun' : 'moon'"
      class="size-4"
    />
  </button>
</template>
