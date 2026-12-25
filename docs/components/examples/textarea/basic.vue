<script setup lang="ts">
import { ref } from "vue";

import {
  Field,
  FieldDescription,
  FieldLabel,
} from "@xingxingmofashu/ui/vue/field";
import { Textarea } from "@xingxingmofashu/ui/vue/textarea";

const bio = ref("Product designer in Lisbon. I write about type and interfaces.");
</script>

<template>
  <Field class="w-full max-w-sm">
    <FieldLabel>Bio</FieldLabel>
    <Textarea
      v-model="bio"
      auto-resize
      :maxlength="160"
      class="max-h-48 resize-none"
      placeholder="Tell us about yourself"
    />
    <FieldDescription>{{ bio.length }} / 160 characters</FieldDescription>
  </Field>
</template>
