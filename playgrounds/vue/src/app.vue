<script setup lang="ts">
import type {
  ReplAdapter,
  ReplConsoleEntry,
  ReplError,
} from "@xingxingmofashu/playground-repl";
import {
  appendEntry,
  createInitialState,
  createLogEntry,
  readStoredState,
  removeDraft,
  ReplExecutionError,
  saveDraft,
  toReplError,
  writeStoredState,
} from "@xingxingmofashu/playground-repl";
import { installTailwindRuntime } from "@xingxingmofashu/playground-repl/tailwind-runtime";
import { Button } from "@xingxingmofashu/ui/vue/button";
import {
  computed,
  defineAsyncComponent,
  onBeforeUnmount,
  onMounted,
  ref,
  watch,
} from "vue";

import BrandMark from "./components/brand-mark.vue";
import ReplIcon from "./components/repl-icon.vue";
import ThemeToggle from "./components/theme-toggle.vue";
import ReplConsole from "./repl/console.vue";
import EditorSkeleton from "./repl/editor-skeleton.vue";
import ReplPreview from "./repl/preview.vue";
import { applyTheme, readTheme, type Theme } from "./theme";

type RunStatus = "idle" | "running" | "success" | "error";

const props = defineProps<{
  adapter: ReplAdapter;
}>();

const adapter = props.adapter;
const { WELCOME_ID, BLANK_ID, getTemplate, welcomeCode } = adapter.templates;
const { exampleById, exampleGroups, loadExampleCode } = adapter.examples;
const storageKey = adapter.storageKey;
const DOCS_URL = `${import.meta.env.BASE_URL}../docs/en/`;

let compilerPromise: Promise<
  typeof import("@xingxingmofashu/playground-repl/compiler")
> | null = null;

function loadCompiler() {
  compilerPromise ??= import("@xingxingmofashu/playground-repl/compiler").catch(
    (error) => {
      compilerPromise = null;
      throw error;
    },
  );

  return compilerPromise;
}

const initial = createInitialState({
  storageKey,
  welcomeId: WELCOME_ID,
  blankId: BLANK_ID,
  welcomeCode,
  hasExample: (id) => exampleById.has(id),
  getTemplate,
});

const exampleId = ref(initial.exampleId);
const code = ref(initial.code);
const autoRun = ref(initial.autoRun);
const resetKey = ref(0);
const entries = ref<ReplConsoleEntry[]>([]);
const error = ref<ReplError | null>(null);
const output = ref<unknown>(null);
const runId = ref(0);
const status = ref<RunStatus>("idle");
const duration = ref<number | null>(null);
const cursor = ref({ line: 1, column: 1 });
const loadingExample = ref(initial.needsLoad);
const copied = ref(false);
const consoleCollapsed = ref(false);
const theme = ref<Theme>(readTheme());
const isDesktop = ref(window.matchMedia("(min-width: 64rem)").matches);
const codeWidth = ref(51);
const consoleHeight = ref(30);

const workspaceRef = ref<HTMLDivElement | null>(null);
const previewPaneRef = ref<HTMLDivElement | null>(null);

let runToken = 0;
let loadToken = 0;
let mounted = true;
let pendingInitialLoad = initial.needsLoad;
let skipNextAutoRun = false;
let cleanCode: string | null = initial.cleanCode;
let autoRunTimer: number | null = null;
let draftTimer: number | null = null;
let copiedTimer: number | null = null;
let stopResize: (() => void) | null = null;

const ReplEditor = defineAsyncComponent({
  loader: () => import("./repl/editor.vue"),
  loadingComponent: EditorSkeleton,
  delay: 0,
});

const lineCount = computed(() => code.value.split("\n").length);
const statusText = computed(() =>
  loadingExample.value
    ? "Loading example…"
    : status.value === "running"
      ? "Starting…"
      : status.value === "error"
        ? "Error"
        : status.value === "success" && duration.value !== null
          ? `${Math.round(duration.value)} ms`
          : "Ready",
);

async function runCode(source: string) {
  const token = ++runToken;
  const startedAt = performance.now();

  status.value = "running";
  error.value = null;
  entries.value = [];

  try {
    const { runRepl } = await loadCompiler();

    if (runToken !== token) return;

    const result = await runRepl(source, {
      modules: adapter.modules,
      globals: adapter.globals,
      fileName: adapter.fileName,
      transformSource: adapter.transformSource,
      onEntry: (entry) => {
        if (runToken !== token || !mounted) return;
        entries.value = appendEntry(entries.value, entry);
      },
    });

    if (runToken !== token || !mounted) return;

    let completion: unknown;

    try {
      completion = await result.completion;
    } catch (reason) {
      throw new ReplExecutionError("evaluate", reason);
    }

    if (runToken !== token || !mounted) return;

    const resolved = adapter.resolveOutput({ ...result, completion });

    if (resolved.kind === "result") {
      entries.value = appendEntry(
        entries.value,
        createLogEntry("result", resolved.resultText ?? ""),
      );
    }

    output.value = resolved.view ?? null;
    error.value = null;
    status.value = "success";
    duration.value = result.durationMs;
    runId.value = token;
  } catch (reason) {
    if (runToken !== token || !mounted) return;

    const nextError = toReplError(reason, "compile");

    error.value = nextError;
    status.value = "error";
    duration.value = performance.now() - startedAt;
    runId.value = token;
    entries.value = appendEntry(
      entries.value,
      createLogEntry("error", `${nextError.name}: ${nextError.message}`),
    );
  }
}

function applyCode(next: string, runNow = true) {
  const changed = next !== code.value;

  code.value = next;
  resetKey.value += 1;

  if (runNow) {
    if (changed) skipNextAutoRun = true;
    void runCode(next);
  }
}

async function loadInitialExample() {
  const token = ++loadToken;
  let cancelled = false;

  try {
    const source = await loadExampleCode(initial.exampleId);

    if (cancelled || loadToken !== token) return;

    pendingInitialLoad = false;
    cleanCode = source;
    loadingExample.value = false;
    applyCode(source);
  } catch (reason) {
    if (cancelled) return;

    pendingInitialLoad = false;
    cleanCode = welcomeCode;
    loadingExample.value = false;
    exampleId.value = WELCOME_ID;

    const nextError = toReplError(reason, "compile");

    error.value = nextError;
    status.value = "error";
  }

  return () => {
    cancelled = true;
  };
}

async function selectExample(nextId: string) {
  if (nextId === exampleId.value) return;

  const previousId = exampleId.value;

  if (code.value !== cleanCode) {
    saveDraft(storageKey, exampleId.value, code.value, autoRun.value);
  }

  const token = ++loadToken;

  exampleId.value = nextId;
  loadingExample.value = true;
  error.value = null;

  const template = getTemplate(nextId);

  if (template !== null) {
    cleanCode = template;
    loadingExample.value = false;
    applyCode(template);
    return;
  }

  const stored = readStoredState(storageKey, WELCOME_ID);
  const draft = stored?.drafts[nextId];

  if (draft !== undefined) {
    cleanCode = null;
    loadingExample.value = false;
    applyCode(draft);
    return;
  }

  try {
    const source = await loadExampleCode(nextId);

    if (loadToken !== token) return;

    cleanCode = source;
    loadingExample.value = false;
    applyCode(source);
  } catch (reason) {
    if (loadToken !== token) return;

    loadingExample.value = false;
    exampleId.value = previousId;

    const nextError = toReplError(reason, "compile");

    error.value = nextError;
    status.value = "error";
  }
}

async function resetExample() {
  removeDraft(storageKey, exampleId.value);

  const template = getTemplate(exampleId.value);

  if (template !== null) {
    cleanCode = template;
    applyCode(template);
    return;
  }

  loadingExample.value = true;

  try {
    const source = await loadExampleCode(exampleId.value);

    cleanCode = source;
    loadingExample.value = false;
    applyCode(source);
  } catch (reason) {
    loadingExample.value = false;

    const nextError = toReplError(reason, "compile");

    error.value = nextError;
    status.value = "error";
  }
}

async function copyCode() {
  try {
    await navigator.clipboard.writeText(code.value);
  } catch {
    const textarea = document.createElement("textarea");

    textarea.value = code.value;
    document.body.append(textarea);
    textarea.select();
    document.execCommand("copy");
    textarea.remove();
  }

  copied.value = true;

  if (copiedTimer !== null) window.clearTimeout(copiedTimer);

  copiedTimer = window.setTimeout(() => {
    copied.value = false;
    copiedTimer = null;
  }, 1500);
}

function handleRenderError(reason: Error, info?: string) {
  const stack = [reason.stack, info]
    .filter((value): value is string => Boolean(value))
    .join("\n");

  output.value = null;
  error.value = {
    phase: "render",
    name: reason.name || "Error",
    message: reason.message,
    stack,
  };
  status.value = "error";
  entries.value = appendEntry(
    entries.value,
    createLogEntry("error", `Render error: ${reason.message}`),
  );
}

function dismissError() {
  error.value = null;
  status.value = "idle";
}

function runCurrent() {
  void runCode(code.value);
}

function handleEditorChange(next: string) {
  code.value = next;
}

function handleCursorChange(line: number, column: number) {
  cursor.value = { line, column };
}

function handleExampleChange(event: Event) {
  const select = event.target as HTMLSelectElement;

  void selectExample(select.value);
}

function handleAutoRunChange(event: Event) {
  autoRun.value = (event.target as HTMLInputElement).checked;
}

function toggleTheme() {
  const next: Theme = theme.value === "dark" ? "light" : "dark";

  theme.value = next;
  applyTheme(next);
}

function startResize(
  event: PointerEvent,
  update: (startX: number, startY: number, deltaX: number, deltaY: number) => void,
) {
  event.preventDefault();
  stopResize?.();

  const startX = event.clientX;
  const startY = event.clientY;

  function handleMove(moveEvent: PointerEvent) {
    update(startX, startY, moveEvent.clientX - startX, moveEvent.clientY - startY);
  }

  function handleUp() {
    stopResize?.();
  }

  stopResize = () => {
    window.removeEventListener("pointermove", handleMove);
    window.removeEventListener("pointerup", handleUp);
    stopResize = null;
  };

  window.addEventListener("pointermove", handleMove);
  window.addEventListener("pointerup", handleUp);
}

function startHorizontalResize(event: PointerEvent) {
  const workspace = workspaceRef.value;

  if (!workspace) return;

  const startWidth = codeWidth.value;
  const totalWidth = Math.max(1, workspace.getBoundingClientRect().width);

  startResize(event, (startX, _startY, deltaX) => {
    const next = startWidth + (deltaX / totalWidth) * 100;

    codeWidth.value = Math.min(75, Math.max(25, next));
  });
}

function startVerticalResize(event: PointerEvent) {
  const pane = previewPaneRef.value;

  if (!pane) return;

  const startHeight = consoleHeight.value;
  const totalHeight = Math.max(1, pane.getBoundingClientRect().height);

  startResize(event, (_startX, startY, _deltaX, deltaY) => {
    const next = startHeight - (deltaY / totalHeight) * 100;

    consoleHeight.value = Math.min(70, Math.max(15, next));
  });
}

watch([autoRun, code], ([nextAutoRun, nextCode]) => {
  if (skipNextAutoRun) {
    skipNextAutoRun = false;
    return;
  }

  if (!nextAutoRun) return;

  if (autoRunTimer !== null) window.clearTimeout(autoRunTimer);

  autoRunTimer = window.setTimeout(() => {
    autoRunTimer = null;
    void runCode(nextCode);
  }, 500);
});

watch(
  [autoRun, code, exampleId, loadingExample],
  ([nextAutoRun, nextCode, nextExampleId, nextLoading]) => {
    if (nextLoading) return;

    if (nextCode === cleanCode) {
      removeDraft(storageKey, nextExampleId);
      return;
    }

    if (draftTimer !== null) window.clearTimeout(draftTimer);

    draftTimer = window.setTimeout(() => {
      draftTimer = null;

      const stored = readStoredState(storageKey, WELCOME_ID);

      writeStoredState(storageKey, {
        exampleId: nextExampleId,
        autoRun: nextAutoRun,
        drafts: { ...stored?.drafts, [nextExampleId]: nextCode },
      });
    }, 300);
  },
  { immediate: true },
);

let mediaQuery: MediaQueryList | null = null;

function handleMediaChange(event: MediaQueryListEvent) {
  isDesktop.value = event.matches;
}

onMounted(() => {
  mounted = true;
  installTailwindRuntime();

  mediaQuery = window.matchMedia("(min-width: 64rem)");
  isDesktop.value = mediaQuery.matches;
  mediaQuery.addEventListener("change", handleMediaChange);

  if (pendingInitialLoad) {
    void loadInitialExample();
  } else {
    void runCode(code.value);
  }
});

onBeforeUnmount(() => {
  mounted = false;

  if (autoRunTimer !== null) window.clearTimeout(autoRunTimer);
  if (draftTimer !== null) window.clearTimeout(draftTimer);
  if (copiedTimer !== null) window.clearTimeout(copiedTimer);

  mediaQuery?.removeEventListener("change", handleMediaChange);
  stopResize?.();
});
</script>

<template>
  <div
    id="top"
    data-testid="repl"
    class="pg-app flex min-h-dvh flex-col text-pg-ink lg:h-dvh lg:overflow-hidden"
  >
    <header
      class="sticky top-0 z-40 shrink-0 border-b border-pg-line bg-pg-canvas/80 backdrop-blur-xl"
    >
      <div
        class="mx-auto flex min-h-16 w-full max-w-[110rem] flex-wrap items-center justify-between gap-x-4 gap-y-2 px-3 py-2 sm:px-5 lg:h-16 lg:flex-nowrap lg:py-0"
      >
        <a
          href="#top"
          class="flex min-w-0 items-center gap-3 rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ui-glass-focus"
        >
          <BrandMark class="size-8 shrink-0 rounded-xl" />
          <span class="min-w-0">
            <span
              class="block truncate text-sm font-semibold tracking-tight text-pg-ink"
            >
              Liquid Glass
            </span>
            <span
              class="block font-mono text-[10px] uppercase tracking-[0.2em] text-pg-muted"
            >
              REPL
            </span>
          </span>
        </a>

        <div class="flex flex-wrap items-center gap-2">
          <ThemeToggle :theme="theme" @toggle="toggleTheme" />
          <details class="group relative">
            <summary
              aria-label="REPL help"
              class="inline-flex size-9 cursor-pointer list-none items-center justify-center rounded-full border border-pg-line text-pg-muted transition-colors hover:bg-pg-line/40 hover:text-pg-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ui-glass-focus [&::-webkit-details-marker]:hidden"
            >
              <ReplIcon name="help-circle" class="size-4" />
            </summary>
            <div
              class="absolute right-0 top-11 z-50 flex w-[min(22rem,calc(100vw-2rem))] flex-col gap-3 rounded-2xl border border-pg-line bg-pg-panel p-4 text-sm leading-6 text-pg-ink shadow-[var(--pg-shadow)] backdrop-blur-xl"
            >
              <p class="font-medium text-pg-ink">{{ adapter.title }}</p>
              <p class="text-pg-muted">
                Preview priority: <code>render(...)</code>, then
                <code>export default</code>, then the last expression.
              </p>
              <p class="text-pg-muted">
                Supported imports:
                <template
                  v-for="(name, index) in adapter.helpImports"
                  :key="name"
                >
                  {{ index > 0 ? ", " : "" }}<code>{{ name }}</code>
                </template>
                .
              </p>
              <p class="text-pg-muted">
                Press <kbd>Ctrl/Cmd + Enter</kbd> to run. Type checking is off;
                syntax and runtime errors appear in the preview panel.
              </p>
              <p class="text-xs text-pg-muted">
                Code runs in this page, not a sandbox. Use a scratch project for
                untrusted code.
              </p>
            </div>
          </details>
          <a
            :href="DOCS_URL"
            target="_blank"
            rel="noreferrer noopener"
            class="inline-flex h-9 items-center gap-1.5 rounded-full border border-pg-line px-3 text-xs font-medium text-pg-muted transition-colors hover:bg-pg-line/40 hover:text-pg-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ui-glass-focus"
          >
            Docs
            <ReplIcon name="external-link" class="size-3.5" />
          </a>
        </div>
      </div>
    </header>

    <main
      class="mx-auto flex w-full max-w-[110rem] flex-1 flex-col gap-3 px-3 pb-4 pt-3 sm:px-5 lg:min-h-0 lg:overflow-hidden"
    >
      <div class="flex shrink-0 flex-wrap items-center gap-2">
        <div
          class="relative min-w-0 basis-full sm:max-w-xs sm:basis-auto sm:flex-1"
        >
          <select
            aria-label="Example"
            :value="exampleId"
            :disabled="loadingExample"
            class="h-9 w-full appearance-none rounded-lg border border-pg-line bg-pg-canvas/70 pl-3 pr-9 text-xs font-medium text-pg-ink transition-colors hover:border-pg-ink/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ui-glass-focus disabled:cursor-wait disabled:opacity-60"
            @change="handleExampleChange"
          >
            <option :value="WELCOME_ID">Welcome</option>
            <option :value="BLANK_ID">Blank</option>
            <optgroup
              v-for="group in exampleGroups"
              :key="group.group"
              :label="group.group"
            >
              <option
                v-for="example in group.examples"
                :key="example.id"
                :value="example.id"
              >
                {{ example.label }}
              </option>
            </optgroup>
          </select>
          <ReplIcon
            name="chevron-down"
            class="pointer-events-none absolute right-2.5 top-1/2 size-3.5 -translate-y-1/2 text-pg-muted"
          />
        </div>

        <div class="flex items-center gap-2">
          <label
            class="inline-flex items-center gap-2 text-xs font-medium text-pg-muted"
          >
            <input
              type="checkbox"
              :checked="autoRun"
              class="size-3.5 accent-current"
              @change="handleAutoRunChange"
            />
            Auto-run
          </label>
          <Button size="sm" @click="runCurrent">
            <template #leading>
              <ReplIcon
                :name="status === 'running' ? 'loader' : 'play'"
                :class="status === 'running' ? 'animate-spin' : ''"
              />
            </template>
            {{ status === "running" ? "Running" : "Run" }}
          </Button>
        </div>

        <div class="ml-auto flex items-center gap-2">
          <span
            aria-live="polite"
            class="font-mono text-[10px] uppercase tracking-[0.16em] text-pg-muted"
          >
            {{ statusText }}
          </span>
        </div>
      </div>

      <div v-if="isDesktop" class="min-h-0 flex-1">
        <div ref="workspaceRef" class="flex h-full min-h-0 w-full">
          <div
            class="min-h-0 min-w-0"
            :style="{ width: `${codeWidth}%` }"
          >
            <section
              data-testid="repl-code"
              class="flex h-[60vh] min-h-104 flex-col overflow-hidden rounded-2xl border border-pg-line bg-pg-canvas/80 shadow-(--pg-shadow) lg:h-full lg:min-h-0"
            >
              <div
                class="flex h-11 shrink-0 items-center justify-between gap-3 border-b border-pg-line px-3"
              >
                <div class="flex min-w-0 items-center gap-2">
                  <span
                    aria-hidden="true"
                    class="size-2 rounded-full bg-emerald-500/70"
                  />
                  <span class="truncate font-mono text-xs text-pg-ink">
                    {{ adapter.fileName }}
                  </span>
                  <span
                    class="rounded-full border border-pg-line px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] text-pg-muted"
                  >
                    {{ adapter.languageLabel }}
                  </span>
                </div>

                <div class="flex items-center gap-1">
                  <button
                    type="button"
                    class="inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11px] text-pg-muted transition-colors hover:bg-pg-line/40 hover:text-pg-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ui-glass-focus"
                    @click="copyCode"
                  >
                    <ReplIcon :name="copied ? 'check' : 'copy'" class="size-3" />
                    {{ copied ? "Copied" : "Copy" }}
                  </button>
                  <button
                    type="button"
                    class="inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11px] text-pg-muted transition-colors hover:bg-pg-line/40 hover:text-pg-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ui-glass-focus"
                    @click="resetExample"
                  >
                    <ReplIcon name="rotate-ccw" class="size-3" />
                    Reset
                  </button>
                </div>
              </div>

              <div class="min-h-0 flex-1">
                <ReplEditor
                  :file-name="adapter.fileName"
                  :language="adapter.editorLanguage"
                  :value="code"
                  :reset-key="resetKey"
                  :theme="theme"
                  @change="handleEditorChange"
                  @run="runCurrent"
                  @cursor-change="handleCursorChange"
                />
              </div>

              <div
                class="flex h-7 shrink-0 items-center justify-between border-t border-pg-line px-3 font-mono text-[10px] text-pg-muted"
              >
                <span>Ln {{ cursor.line }}, Col {{ cursor.column }}</span>
                <span>{{ lineCount }} lines</span>
              </div>
            </section>
          </div>

          <div
            role="separator"
            aria-label="Resize code and preview panes"
            class="group relative w-4 shrink-0 cursor-col-resize touch-none select-none bg-transparent"
            @pointerdown="startHorizontalResize"
          >
            <span
              class="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-pg-line transition-colors group-hover:bg-pg-muted/60"
            />
            <span
              class="absolute top-1/2 left-1/2 flex h-10 w-2 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-pg-line bg-pg-panel opacity-0 shadow-sm transition-opacity group-hover:opacity-100"
            >
              <span class="h-3 w-0.5 rounded-full bg-pg-muted/60" />
            </span>
          </div>

          <div ref="previewPaneRef" class="flex h-full min-h-0 min-w-0 flex-1 flex-col gap-3">
            <div class="min-h-0 flex-1">
              <ReplPreview
                :view="output"
                :error="error"
                :run-id="runId"
                @render-error="handleRenderError"
                @dismiss-error="dismissError"
              />
            </div>

            <template v-if="!consoleCollapsed">
              <div
                role="separator"
                aria-label="Resize preview and console panes"
                class="group relative h-4 shrink-0 cursor-row-resize touch-none select-none bg-transparent"
                @pointerdown="startVerticalResize"
              >
                <span
                  class="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-pg-line transition-colors group-hover:bg-pg-muted/60"
                />
                <span
                  class="absolute left-1/2 top-1/2 flex h-2 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-pg-line bg-pg-panel opacity-0 shadow-sm transition-opacity group-hover:opacity-100"
                >
                  <span class="h-0.5 w-3 rounded-full bg-pg-muted/60" />
                </span>
              </div>
            </template>

            <div
              class="min-h-0 shrink-0"
              :class="consoleCollapsed ? 'h-11' : ''"
              :style="
                consoleCollapsed ? undefined : { height: `${consoleHeight}%` }
              "
            >
              <ReplConsole
                :entries="entries"
                :collapsed="consoleCollapsed"
                fill
                @toggle="consoleCollapsed = !consoleCollapsed"
                @clear="entries = []"
              />
            </div>
          </div>
        </div>
      </div>

      <div v-else class="flex min-h-0 flex-1 flex-col gap-3">
        <section
          data-testid="repl-code"
          class="flex h-[60vh] min-h-104 flex-col overflow-hidden rounded-2xl border border-pg-line bg-pg-canvas/80 shadow-(--pg-shadow) lg:h-full lg:min-h-0"
        >
          <div
            class="flex h-11 shrink-0 items-center justify-between gap-3 border-b border-pg-line px-3"
          >
            <div class="flex min-w-0 items-center gap-2">
              <span
                aria-hidden="true"
                class="size-2 rounded-full bg-emerald-500/70"
              />
              <span class="truncate font-mono text-xs text-pg-ink">
                {{ adapter.fileName }}
              </span>
              <span
                class="rounded-full border border-pg-line px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] text-pg-muted"
              >
                {{ adapter.languageLabel }}
              </span>
            </div>

            <div class="flex items-center gap-1">
              <button
                type="button"
                class="inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11px] text-pg-muted transition-colors hover:bg-pg-line/40 hover:text-pg-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ui-glass-focus"
                @click="copyCode"
              >
                <ReplIcon :name="copied ? 'check' : 'copy'" class="size-3" />
                {{ copied ? "Copied" : "Copy" }}
              </button>
              <button
                type="button"
                class="inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11px] text-pg-muted transition-colors hover:bg-pg-line/40 hover:text-pg-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ui-glass-focus"
                @click="resetExample"
              >
                <ReplIcon name="rotate-ccw" class="size-3" />
                Reset
              </button>
            </div>
          </div>

          <div class="min-h-0 flex-1">
            <ReplEditor
              :file-name="adapter.fileName"
              :language="adapter.editorLanguage"
              :value="code"
              :reset-key="resetKey"
              :theme="theme"
              @change="handleEditorChange"
              @run="runCurrent"
              @cursor-change="handleCursorChange"
            />
          </div>

          <div
            class="flex h-7 shrink-0 items-center justify-between border-t border-pg-line px-3 font-mono text-[10px] text-pg-muted"
          >
            <span>Ln {{ cursor.line }}, Col {{ cursor.column }}</span>
            <span>{{ lineCount }} lines</span>
          </div>
        </section>

        <div class="flex min-h-0 flex-col gap-3">
          <ReplPreview
            :view="output"
            :error="error"
            :run-id="runId"
            @render-error="handleRenderError"
            @dismiss-error="dismissError"
          />
          <ReplConsole
            :entries="entries"
            :collapsed="consoleCollapsed"
            @toggle="consoleCollapsed = !consoleCollapsed"
            @clear="entries = []"
          />
        </div>
      </div>
    </main>
  </div>
</template>
