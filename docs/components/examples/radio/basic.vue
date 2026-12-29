<script setup lang="ts">
import { ref } from "vue";

import {
  Field,
  FieldDescription,
  FieldLabel,
} from "@xingxingmofashu/ui/vue/field";
import {
  Radio,
  RadioGroup,
  RadioIndicator,
} from "@xingxingmofashu/ui/vue/radio";

const plans = [
  { value: "starter", label: "Starter" },
  { value: "pro", label: "Pro" },
  { value: "team", label: "Team" },
];
const plan = ref<string | null>("pro");
</script>

<template>
  <Field class="w-full max-w-sm">
    <FieldLabel>Plan</FieldLabel>
    <FieldDescription>Pick the plan that fits your team.</FieldDescription>
    <RadioGroup v-model:value="plan" class="mt-2">
      <label
        v-for="item in plans"
        :key="item.value"
        class="flex items-center gap-3 text-sm text-ui-ink"
      >
        <Radio :value="item.value">
          <RadioIndicator />
        </Radio>
        {{ item.label }}
      </label>
    </RadioGroup>
    <p aria-live="polite" class="text-sm text-ui-ink/70">
      Selected: {{ plan ?? "none" }}
    </p>
  </Field>
</template>
