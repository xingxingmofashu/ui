<script setup lang="ts">
import type { ReplError } from "@xingxingmofashu/playground-repl";
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from "vue";
import { createApp, type App } from "vue";

import ReplIcon from "../components/repl-icon.vue";
import { isVueView, normalizeError } from "./runtime";

const props = defineProps<{
  view: unknown;
  error: ReplError | null;
  runId: number;
}>();

const emit = defineEmits<{
  "render-error": [error: Error, info?: string];
  "dismiss-error": [];
}>();

const hostRef = ref<HTMLDivElement | null>(null);
let app: App<Element> | null = null;

const phaseLabels = {
  compile: "Compile error",
  evaluate: "Runtime error",
  render: "Render error",
} as const;

const current = computed(() =>
  isVueView(props.view) ? props.view : null,
);
const hasOutput = computed(
  () => props.view !== null && props.view !== undefined,
);
const status = computed(() =>
  props.error ? "Error" : hasOutput.value ? "Live" : "Empty",
);

function unmountPreview() {
  if (app) {
    app.unmount();
    app = null;
  }

  if (hostRef.value) {
    hostRef.value.innerHTML = "";
  }
}

function mountPreview() {
  unmountPreview();

  const view = current.value;
  const host = hostRef.value;

  if (!view || view.type === "text" || !host) return;

  const rootComponent =
    view.type === "vnode"
      ? { render: () => view.vnode }
      : view.component;
  const nextApp = createApp(rootComponent);

  app = nextApp;
  nextApp.config.errorHandler = (error) => {
    emit("render-error", normalizeError(error));
  };

  try {
    nextApp.mount(host);
  } catch (error) {
    host.innerHTML = "";
    app = null;
    emit("render-error", normalizeError(error));
  }
}

onMounted(mountPreview);

watch(
  [current, () => props.runId],
  async () => {
    await nextTick();
    mountPreview();
  },
  { flush: "post" },
);

onBeforeUnmount(unmountPreview);
</script>

<template>
  <section
    aria-label="Preview"
    data-testid="repl-preview"
    class="flex h-full min-h-88 flex-1 flex-col overflow-hidden rounded-2xl border border-pg-line bg-pg-canvas/70 shadow-(--pg-shadow) lg:min-h-0"
  >
    <div
      class="flex h-11 shrink-0 items-center justify-between gap-3 border-b border-pg-line px-3"
    >
      <div class="flex items-center gap-2">
        <span
          aria-hidden="true"
          class="size-1.5 rounded-full"
          :class="
            props.error
              ? 'bg-rose-500'
              : hasOutput
                ? 'bg-emerald-500'
                : 'bg-pg-muted/50'
          "
        />
        <span class="text-xs font-medium tracking-wide text-pg-ink">
          Preview
        </span>
      </div>
      <span
        class="font-mono text-[10px] uppercase tracking-[0.16em] text-pg-muted"
      >
        {{ status }}
      </span>
    </div>

    <div
      v-if="props.error"
      data-testid="repl-error"
      role="alert"
      class="shrink-0 border-b border-rose-500/20 bg-rose-500/10 px-3 py-3 text-rose-900 dark:text-rose-100"
    >
      <div class="flex items-start gap-2">
        <ReplIcon name="alert-circle" class="mt-0.5 size-4 shrink-0" />
        <div class="min-w-0 flex-1">
          <p
            class="font-mono text-[10px] uppercase tracking-[0.16em] text-rose-700/80 dark:text-rose-200/80"
          >
            {{ phaseLabels[props.error.phase] }}
          </p>
          <pre
            class="mt-1 whitespace-pre-wrap wrap-break-word font-mono text-xs leading-5"
          >{{ props.error.message }}</pre>
          <details v-if="props.error.stack" class="mt-2">
            <summary
              class="cursor-pointer text-[11px] text-rose-700/70 dark:text-rose-200/60"
            >
              Stack trace
            </summary>
            <pre
              class="mt-1 max-h-40 overflow-auto whitespace-pre-wrap wrap-break-word font-mono text-[10px] leading-4 text-rose-800/70 dark:text-rose-100/60"
            >{{ props.error.stack }}</pre>
          </details>
        </div>
        <button
          type="button"
          aria-label="Dismiss error"
          class="rounded-md p-1 text-rose-700/60 transition-colors hover:bg-rose-500/10 hover:text-rose-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ui-glass-focus dark:text-rose-200/60 dark:hover:text-rose-100"
          @click="emit('dismiss-error')"
        >
          <ReplIcon name="x" class="size-3.5" />
        </button>
      </div>
    </div>

    <div class="pg-stage min-h-0 flex-1 overflow-auto p-5 sm:p-8">
      <div
        class="relative flex min-h-full items-center justify-center"
        :class="props.error && hasOutput ? 'pointer-events-none opacity-35' : ''"
      >
        <template v-if="props.error">
          <div v-if="hasOutput" aria-hidden="true" class="w-full">
            <div v-if="current?.type === 'text'" class="text-sm leading-6 text-pg-ink">
              {{ current.text }}
            </div>
            <div v-else ref="hostRef" class="contents" />
          </div>
          <div
            v-else
            class="flex min-h-full flex-col items-center justify-center gap-3 text-center text-pg-muted"
          >
            <span
              class="flex size-10 items-center justify-center rounded-full border border-pg-line bg-pg-panel"
            >
              <ReplIcon name="file-code" class="size-4" />
            </span>
            <p class="max-w-sm text-sm leading-6">
              No successful preview yet. Fix the error and run again.
            </p>
            <p
              class="max-w-sm font-mono text-[10px] uppercase tracking-[0.16em] text-pg-muted/70"
            >
              Export a component, return a view, or call render()
            </p>
          </div>
        </template>
        <template v-else-if="hasOutput">
          <div
            v-if="current?.type === 'text'"
            class="text-sm leading-6 text-pg-ink"
          >
            {{ current.text }}
          </div>
          <div v-else ref="hostRef" class="contents" />
        </template>
        <div
          v-else
          class="flex min-h-full flex-col items-center justify-center gap-3 text-center text-pg-muted"
        >
          <span
            class="flex size-10 items-center justify-center rounded-full border border-pg-line bg-pg-panel"
          >
            <ReplIcon name="file-code" class="size-4" />
          </span>
          <p class="max-w-sm text-sm leading-6">
            Nothing to preview yet. Write a component or evaluate an expression.
          </p>
          <p
            class="max-w-sm font-mono text-[10px] uppercase tracking-[0.16em] text-pg-muted/70"
          >
            Export a component, return a view, or call render()
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
