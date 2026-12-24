<script setup lang="ts">
import { ref } from "vue";

import { Button } from "@xingxingmofashu/ui/vue/button";

const count = ref(0);
</script>

<template>
  <div class="flex w-full flex-col items-center gap-4">
    <div class="flex flex-wrap items-center justify-center gap-3">
      <Button @click="count += 1">Add one</Button>
      <Button size="sm" :disabled="count === 0" @click="count = 0">
        Reset
      </Button>
    </div>
    <p aria-live="polite" class="text-sm text-ui-ink/70">
      Clicked {{ count }} {{ count === 1 ? "time" : "times" }}
    </p>
  </div>
</template>
