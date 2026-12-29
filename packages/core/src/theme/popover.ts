import { tv } from "tailwind-variants";

export default tv({
  slots: {
    popup: [
      "relative isolate z-50 flex w-[min(20rem,calc(100vw-2rem))] max-w-[calc(100vw-2rem)] flex-col",
      "rounded-[1.25rem] text-ui-ink outline-none",
      "[transform-origin:var(--transform-origin)]",
      "transition-[opacity,scale,translate] duration-150 ease-out",
      "data-starting-style:scale-95 data-starting-style:opacity-0",
      "data-ending-style:scale-95 data-ending-style:opacity-0",
      "motion-reduce:transition-none",
    ],
    glass: [
      "ui-glass ui-glass-overlay ui-glass-inner ui-glass-highlight",
      "pointer-events-none absolute inset-0 z-0 overflow-hidden rounded-[inherit]",
    ],
    overlay: "ui-glass-rim",
    content: "relative z-10 flex min-w-0 flex-col gap-2 p-4",
    title: [
      "min-w-0 text-base font-semibold tracking-tight text-ui-ink",
      "[filter:var(--ui-drop-shadow-label)]",
    ],
    description:
      "min-w-0 text-sm leading-relaxed text-ui-ink opacity-85",
    shortcut: "text-xs opacity-60",
    arrow: [
      "block size-2.5 rotate-45 border border-ui-glass-border bg-ui-glass-overlay-surface",
      "shadow-[0_1px_2px_rgb(0_0_0/0.12)]",
      "data-[side=top]:-bottom-[5px]",
      "data-[side=bottom]:-top-[5px]",
      "data-[side=left]:-right-[5px]",
      "data-[side=right]:-left-[5px]",
    ],
  },
});
