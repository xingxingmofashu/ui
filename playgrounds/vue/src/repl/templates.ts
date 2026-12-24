import { createTemplates } from "@xingxingmofashu/playground-repl";

import welcomeCode from "./welcome.vue?raw";

const blankCode = `<script setup lang="ts">
import { Button } from "@xingxingmofashu/ui/vue/button";
</script>

<template>
  <Button>Click me</Button>
</template>
`;

const { BLANK_ID, WELCOME_ID, getTemplate } = createTemplates({
  welcomeCode,
  blankCode,
});

export { BLANK_ID, WELCOME_ID, getTemplate, welcomeCode };
