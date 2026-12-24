import type { ReplAdapter } from "@xingxingmofashu/playground-repl/adapter";

import { examples } from "./examples";
import { reactGlobals, reactModules } from "./modules";
import { resolveReactOutput } from "./runtime";
import {
  BLANK_ID,
  WELCOME_ID,
  getTemplate,
  welcomeCode,
} from "./templates";

const reactPlayground: ReplAdapter = {
  id: "react",
  title: "React REPL",
  fileName: "App.tsx",
  languageLabel: "TSX",
  editorLanguage: "typescript",
  storageKey: "ui-playground-repl-v1",
  modules: reactModules,
  globals: reactGlobals,
  examples,
  templates: { WELCOME_ID, BLANK_ID, getTemplate, welcomeCode },
  helpImports: [
    "react",
    "@xingxingmofashu/ui",
    "@xingxingmofashu/ui-react",
    "lucide-react",
  ],
  resolveOutput: resolveReactOutput,
};

export { reactPlayground };
