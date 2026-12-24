<script setup lang="ts">
import { monaco } from "@xingxingmofashu/playground-repl/monaco";
import { onBeforeUnmount, onMounted, ref, watch } from "vue";

const props = defineProps<{
  fileName: string;
  language: string;
  value: string;
  resetKey: number;
  theme: "light" | "dark";
}>();

const emit = defineEmits<{
  change: [value: string];
  run: [];
  "cursor-change": [line: number, column: number];
}>();

const containerRef = ref<HTMLDivElement | null>(null);
let editor: monaco.editor.IStandaloneCodeEditor | null = null;
let applyingExternalValue = false;
let appliedResetKey = props.resetKey;

function onCreate() {
  const container = containerRef.value;

  if (!container) return;

  const modelUri = monaco.Uri.parse(`file:///${props.fileName}`);

  monaco.editor.getModel(modelUri)?.dispose();

  const model = monaco.editor.createModel(
    props.value,
    props.language,
    modelUri,
  );

  const instance = monaco.editor.create(container, {
    model,
    theme: props.theme === "dark" ? "liquid-dark" : "liquid-light",
    ariaLabel: "Code editor",
    automaticLayout: true,
    fontFamily:
      'ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, "Liberation Mono", monospace',
    fontSize: 13,
    lineHeight: 22,
    minimap: { enabled: false },
    padding: { top: 16, bottom: 16 },
    scrollBeyondLastLine: false,
    smoothScrolling: true,
    renderLineHighlight: "all",
    renderWhitespace: "selection",
    roundedSelection: true,
    wordWrap: "on",
    tabSize: 2,
    insertSpaces: true,
    lineNumbersMinChars: 3,
    overviewRulerLanes: 0,
    hideCursorInOverviewRuler: true,
    scrollbar: {
      verticalScrollbarSize: 10,
      horizontalScrollbarSize: 10,
      useShadows: false,
    },
    bracketPairColorization: { enabled: true },
    guides: { bracketPairs: true, indentation: true },
    suggest: { showWords: true },
    quickSuggestions: { other: true, comments: false, strings: false },
    formatOnPaste: true,
    formatOnType: false,
    fixedOverflowWidgets: true,
    stickyScroll: { enabled: false },
    contextmenu: true,
  });

  editor = instance;

  instance.onDidChangeModelContent(() => {
    if (applyingExternalValue) return;
    emit("change", instance.getValue());
  });

  instance.onDidChangeCursorPosition((event) => {
    emit(
      "cursor-change",
      event.position.lineNumber,
      event.position.column,
    );
  });

  instance.addAction({
    id: "repl.run",
    label: "Run REPL",
    keybindings: [monaco.KeyMod.CtrlCmd | monaco.KeyCode.Enter],
    contextMenuGroupId: "navigation",
    run: () => {
      emit("run");
    },
  });

  const position = instance.getPosition();

  emit(
    "cursor-change",
    position?.lineNumber ?? 1,
    position?.column ?? 1,
  );
}

onMounted(onCreate);

watch(
  () => props.theme,
  (theme) => {
    monaco.editor.setTheme(
      theme === "dark" ? "liquid-dark" : "liquid-light",
    );
  },
);

watch(
  () => props.value,
  (value) => {
    if (!editor || editor.getValue() === value) return;

    applyingExternalValue = true;
    editor.setValue(value);
    applyingExternalValue = false;
  },
);

watch(
  () => props.resetKey,
  (resetKey) => {
    if (appliedResetKey === resetKey) return;

    appliedResetKey = resetKey;

    if (!editor) return;

    editor.setPosition({ lineNumber: 1, column: 1 });
    editor.setScrollPosition({ scrollTop: 0 });
  },
);

onBeforeUnmount(() => {
  const instance = editor;
  const model = instance?.getModel() ?? null;

  editor = null;
  instance?.dispose();
  model?.dispose();
});
</script>

<template>
  <div ref="containerRef" class="h-full w-full" />
</template>
