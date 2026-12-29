import { tv } from "tailwind-variants";

export default tv({
  slots: {
    popup: [
      "relative isolate z-50 flex max-w-[min(18rem,calc(100vw-2rem))] items-center text-ui-ink outline-none",
      "rounded-full",
      "[transform-origin:var(--transform-origin)]",
      "transition-[opacity,scale,translate] duration-150 ease-out",
      "data-starting-style:scale-95 data-starting-style:opacity-0",
      "data-ending-style:scale-95 data-ending-style:opacity-0",
      "data-instant:transition-none",
      "motion-reduce:transition-none",
    ],
    glass: [
      "ui-glass ui-glass-overlay ui-glass-highlight",
      "pointer-events-none absolute inset-0 z-0 overflow-hidden rounded-[inherit]",
    ],
    overlay: "ui-glass-rim",
    content:
      "relative z-10 flex min-w-0 items-center gap-1.5 px-3 py-1.5 text-xs font-medium leading-none text-ui-ink",
    shortcut: "text-[0.6875rem] opacity-60",
    arrow: [
      "block size-2 rotate-45 border border-ui-glass-border bg-ui-glass-overlay-surface",
      "shadow-[0_1px_2px_rgb(0_0_0/0.12)]",
      "data-[side=top]:-bottom-[4px]",
      "data-[side=bottom]:-top-[4px]",
      "data-[side=left]:-right-[4px]",
      "data-[side=right]:-left-[4px]",
    ],
  },
});
