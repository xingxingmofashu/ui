<script setup lang="ts">
import { Mail, X } from "@lucide/vue";
import { ref } from "vue";

import {
  Field,
  FieldDescription,
  FieldLabel,
} from "@xingxingmofashu/ui/vue/field";
import {
  Input,
  InputClear,
  InputGroup,
} from "@xingxingmofashu/ui/vue/input";

const value = ref("hello@example.com");
</script>

<template>
  <div class="flex w-full max-w-sm flex-col gap-4">
    <Field>
      <FieldLabel>Email</FieldLabel>
      <InputGroup>
        <Mail aria-hidden="true" class="size-4 opacity-60" />
        <Input v-model="value" placeholder="you@example.com" />
        <InputClear aria-label="Clear email">
          <X aria-hidden="true" />
        </InputClear>
      </InputGroup>
      <FieldDescription>We only use it for sign-in.</FieldDescription>
    </Field>
    <Field>
      <FieldLabel>Small input</FieldLabel>
      <Input size="sm" placeholder="Small input" />
    </Field>
    <p aria-live="polite" class="text-sm text-ui-ink/70">
      Value: {{ value || "empty" }}
    </p>
  </div>
</template>
