<script setup lang="ts">
import { computed, ref } from "vue";

import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@xingxingmofashu/ui/vue/field";
import { Input } from "@xingxingmofashu/ui/vue/input";

const email = ref("");
const invalid = computed(() => email.value.length > 0 && !email.value.includes("@"));
</script>

<template>
  <FieldSet class="w-full max-w-sm">
    <FieldLegend>Account</FieldLegend>
    <FieldGroup>
      <Field :invalid="invalid || undefined">
        <FieldLabel>Email</FieldLabel>
        <Input v-model="email" type="email" placeholder="you@example.com" />
        <FieldDescription>Used only for sign-in.</FieldDescription>
        <FieldError v-if="invalid" match>Enter a valid email address.</FieldError>
      </Field>
      <Field disabled>
        <FieldLabel>Username</FieldLabel>
        <Input default-value="hollis" />
        <FieldDescription>Disabled by its field.</FieldDescription>
      </Field>
    </FieldGroup>
  </FieldSet>
</template>
