<script setup lang="ts">
import { ref } from "vue";

import {
  Checkbox,
  CheckboxGroup,
  CheckboxIndicator,
} from "@xingxingmofashu/ui/vue/checkbox";
import {
  Field,
  FieldDescription,
  FieldLabel,
} from "@xingxingmofashu/ui/vue/field";

const options = [
  { value: "email", label: "Email" },
  { value: "sms", label: "SMS" },
  { value: "push", label: "Push notifications" },
];
const allValues = options.map((option) => option.value);
const selected = ref(["email"]);
</script>

<template>
  <Field class="w-full max-w-sm">
    <FieldLabel>Notifications</FieldLabel>
    <FieldDescription>
      Choose how we tell you about your orders.
    </FieldDescription>
    <CheckboxGroup
      v-model:value="selected"
      :all-values="allValues"
      class="mt-2"
    >
      <label
        v-for="option in options"
        :key="option.value"
        class="flex items-center gap-3 text-sm text-ui-ink"
      >
        <Checkbox :value="option.value">
          <CheckboxIndicator />
        </Checkbox>
        {{ option.label }}
      </label>
    </CheckboxGroup>
    <p aria-live="polite" class="text-sm text-ui-ink/70">
      Selected: {{ selected.length ? selected.join(", ") : "none" }}
    </p>
  </Field>
</template>
