<script setup lang="ts">
import type { ReplConsoleEntry } from "@xingxingmofashu/playground-repl";
import { nextTick, ref, watch } from "vue";

import ReplIcon from "../components/repl-icon.vue";

const props = defineProps<{
  entries: ReplConsoleEntry[];
  collapsed: boolean;
  fill?: boolean;
}>();

const emit = defineEmits<{
  toggle: [];
  clear: [];
}>();

const levelClasses: Record<ReplConsoleEntry["level"], string> = {
  log: "text-pg-ink/75",
  info: "text-sky-700 dark:text-sky-300",
  warn: "text-amber-700 dark:text-amber-300",
  error: "text-rose-700 dark:text-rose-300",
  debug: "text-pg-muted",
  result: "text-emerald-700 dark:text-emerald-300",
};

const scrollRef = ref<HTMLDivElement | null>(null);
const stickToBottom = ref(true);

watch(
  () => props.entries.length,
  async () => {
    if (props.entries.length === 0) return;

    await nextTick();

    const element = scrollRef.value;

    if (element && stickToBottom.value) {
      element.scrollTop = element.scrollHeight;
    }
  },
);

function handleScroll() {
  const element = scrollRef.value;

  if (!element) return;

  stickToBottom.value =
    element.scrollHeight - element.scrollTop - element.clientHeight < 24;
}
</script>

<template>
  <section
    data-testid="repl-console"
    aria-label="Console"
    class="flex min-h-0 flex-col overflow-hidden rounded-2xl border border-pg-line bg-pg-canvas/80 text-pg-ink shadow-[var(--pg-shadow)]"
    :class="
      props.fill
        ? 'h-full'
        : props.collapsed
          ? 'h-11 shrink-0'
          : 'h-56 shrink-0'
    "
  >
    <div
      class="flex h-11 shrink-0 items-center justify-between gap-2 border-b border-pg-line px-3"
    >
      <button
        type="button"
        :aria-expanded="!props.collapsed"
        class="flex min-w-0 items-center gap-2 rounded-lg px-1 py-1 text-left text-pg-muted transition-colors hover:text-pg-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ui-glass-focus"
        @click="emit('toggle')"
      >
        <ReplIcon
          name="chevron-down"
          class="size-3.5 text-pg-muted/70 transition-transform"
          :class="props.collapsed ? '-rotate-90' : ''"
        />
        <ReplIcon name="terminal" class="size-3.5 text-pg-muted/70" />
        <span class="text-xs font-medium tracking-wide text-pg-ink/80">
          Console
        </span>
        <span
          class="rounded-full border border-pg-line px-1.5 py-0.5 font-mono text-[10px] tabular-nums text-pg-muted/70"
        >
          {{ props.entries.length }}
        </span>
      </button>

      <button
        type="button"
        aria-label="Clear console"
        title="Clear console"
        class="rounded-lg p-1.5 text-pg-muted/70 transition-colors hover:bg-pg-line/40 hover:text-pg-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ui-glass-focus"
        @click="emit('clear')"
      >
        <ReplIcon name="trash-2" class="size-3.5" />
      </button>
    </div>

    <div
      v-if="!props.collapsed"
      ref="scrollRef"
      role="log"
      aria-live="polite"
      aria-relevant="additions"
      class="min-h-0 flex-1 overflow-auto p-3 font-mono text-[12px] leading-5"
      @scroll="handleScroll"
    >
      <div
        v-if="props.entries.length === 0"
        class="flex h-full min-h-16 flex-col items-center justify-center gap-2 text-center text-pg-muted/60"
      >
        <ReplIcon name="terminal" class="size-4" />
        <p class="max-w-64 text-[11px] leading-5">
          console.log output and expression results appear here.
        </p>
      </div>
      <div v-else class="flex flex-col gap-1">
        <div
          v-for="entry in props.entries"
          :key="entry.id"
          class="flex items-start gap-2"
        >
          <span
            class="w-12 shrink-0 select-none text-right text-[10px] uppercase tracking-[0.12em]"
            :class="levelClasses[entry.level]"
          >
            {{ entry.level === "result" ? "←" : entry.level }}
          </span>
          <pre
            class="min-w-0 flex-1 whitespace-pre-wrap break-words font-mono text-[12px] leading-5 text-pg-ink/85"
          >{{ entry.text }}</pre>
        </div>
      </div>
    </div>
  </section>
</template>
