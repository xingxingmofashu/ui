<script setup lang="ts">
import { Mail, X } from "@lucide/vue";
import { ref } from "vue";

import {
  Input,
  InputClear,
  InputGroup,
} from "@xingxingmofashu/ui/vue/input";

const value = ref("hello@example.com");
</script>

<template>
  <div class="flex w-full max-w-sm flex-col gap-3">
    <label class="flex flex-col gap-1.5 text-sm text-ui-ink">
      Email
      <InputGroup>
        <Mail aria-hidden="true" class="size-4 opacity-60" />
        <Input v-model="value" placeholder="you@example.com" />
        <InputClear aria-label="Clear email">
          <X aria-hidden="true" />
        </InputClear>
      </InputGroup>
    </label>
    <Input size="sm" aria-label="Small input" placeholder="Small input" />
    <p aria-live="polite" class="text-sm text-ui-ink/70">
      Value: {{ value || "empty" }}
    </p>
  </div>
</template>
