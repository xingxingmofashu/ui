import { tv } from "tailwind-variants";

export default tv({
  slots: {
    popup: [
      "relative isolate z-50 flex max-w-[min(18rem,calc(100vw-2rem))] items-center gap-1.5",
      "rounded-full bg-ui-ink px-2.5 py-1.5 text-[length:0.75rem] font-medium leading-none text-ui-surface",
      "shadow-[0_4px_12px_rgb(0_0_0/0.18)] outline-none",
      "[transform-origin:var(--transform-origin)]",
      "transition-[opacity,scale,translate] duration-150 ease-out",
      "data-starting-style:scale-95 data-starting-style:opacity-0",
      "data-ending-style:scale-95 data-ending-style:opacity-0",
      "data-instant:transition-none",
      "motion-reduce:transition-none",
    ],
    shortcut: "text-[0.6875rem] opacity-65",
    arrow: [
      "block size-2 rotate-45 rounded-[2px] bg-ui-ink",
      "data-[side=top]:-bottom-[3px]",
      "data-[side=bottom]:-top-[3px]",
      "data-[side=left]:-right-[3px]",
      "data-[side=right]:-left-[3px]",
    ],
  },
});
