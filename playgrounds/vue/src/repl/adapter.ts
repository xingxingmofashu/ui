import type { ReplAdapter } from "@xingxingmofashu/playground-repl/adapter";

import { examples } from "./examples";
import { vueGlobals, vueModules } from "./modules";
import { resolveVueOutput } from "./runtime";
import { compileVueSfc } from "./sfc";
import {
  BLANK_ID,
  WELCOME_ID,
  getTemplate,
  welcomeCode,
} from "./templates";

const vuePlayground: ReplAdapter = {
  id: "vue",
  title: "Vue REPL",
  fileName: "App.vue",
  languageLabel: "Vue SFC",
  editorLanguage: "html",
  storageKey: "ui-playground-repl-v1-vue",
  modules: vueModules,
  globals: vueGlobals,
  transformSource: compileVueSfc,
  examples,
  templates: { WELCOME_ID, BLANK_ID, getTemplate, welcomeCode },
  helpImports: [
    "vue",
    "@xingxingmofashu/ui/vue",
    "@xingxingmofashu/ui",
    "@lucide/vue",
  ],
  resolveOutput: resolveVueOutput,
};

export { vuePlayground };
