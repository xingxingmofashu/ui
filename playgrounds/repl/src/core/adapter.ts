import type { ReplModuleMap, ReplRunResult } from "./runtime";

type ReplExample = {
  id: string;
  label: string;
  group: string;
  load: () => Promise<string>;
};

type ReplExampleGroup = {
  group: string;
  examples: ReplExample[];
};

type ReplExamples = {
  exampleById: Map<string, ReplExample>;
  exampleGroups: ReplExampleGroup[];
  loadExampleCode: (id: string) => Promise<string>;
};

type ReplTemplates = {
  WELCOME_ID: string;
  BLANK_ID: string;
  getTemplate: (id: string) => string | null;
  welcomeCode: string;
};

type ReplOutputKind =
  | "render"
  | "default"
  | "completion"
  | "result"
  | "none";

type ReplOutput = {
  kind: ReplOutputKind;
  view?: unknown;
  resultText?: string;
};

type ReplAdapter = {
  id: "react" | "vue";
  title: string;
  fileName: string;
  languageLabel: string;
  editorLanguage: string;
  storageKey: string;
  modules: ReplModuleMap;
  globals?: Record<string, unknown>;
  transformSource?: (source: string) => Promise<string> | string;
  examples: ReplExamples;
  templates: ReplTemplates;
  helpImports: string[];
  resolveOutput: (result: ReplRunResult) => ReplOutput;
};

export type {
  ReplAdapter,
  ReplExample,
  ReplExampleGroup,
  ReplExamples,
  ReplOutput,
  ReplOutputKind,
  ReplTemplates,
};
