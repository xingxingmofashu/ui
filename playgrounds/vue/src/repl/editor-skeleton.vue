<template>
  <div
    role="status"
    class="flex h-full flex-col gap-3 p-4 font-mono text-[12px] text-pg-muted"
  >
    <span class="sr-only">Loading editor</span>
    <div class="h-3 w-1/3 animate-pulse rounded-full bg-pg-line/70" />
    <div class="h-3 w-2/3 animate-pulse rounded-full bg-pg-line/50" />
    <div class="h-3 w-1/2 animate-pulse rounded-full bg-pg-line/40" />
    <div class="mt-3 h-3 w-3/4 animate-pulse rounded-full bg-pg-line/30" />
    <div class="h-3 w-2/5 animate-pulse rounded-full bg-pg-line/20" />
  </div>
</template>
