<script setup lang="ts">
import { ref } from "vue";

import {
  Field,
  FieldDescription,
  FieldLabel,
} from "@xingxingmofashu/ui/vue/field";
import { Switch, SwitchThumb } from "@xingxingmofashu/ui/vue/switch";

const on = ref(true);
</script>

<template>
  <Field class="w-full max-w-sm">
    <div class="flex items-center justify-between gap-4">
      <div class="flex min-w-0 flex-col gap-1.5">
        <FieldLabel>Weekly digest</FieldLabel>
        <FieldDescription>
          A summary of your week, every Monday.
        </FieldDescription>
      </div>
      <Switch v-model:checked="on">
        <SwitchThumb />
      </Switch>
    </div>
    <p aria-live="polite" class="text-sm text-ui-ink/70">
      Status: {{ on ? "On" : "Off" }}
    </p>
  </Field>
</template>
