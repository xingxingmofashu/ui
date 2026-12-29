import { tv } from "tailwind-variants";

export default tv({
  slots: {
    root: "relative isolate text-ui-ink",
    glass: [
      "ui-glass ui-glass-inner ui-glass-highlight",
      "pointer-events-none absolute inset-0 -z-10 overflow-hidden rounded-[inherit] border-t-transparent",
    ],
    overlay: "ui-glass-rim",
    item: ["relative min-w-0", "last:border-b-0"],
    header: "m-0 min-w-0",
    trigger: [
      "relative flex w-full min-w-0 cursor-pointer select-none items-center justify-between gap-3",
      "border-b border-transparent text-start text-ui-ink outline-none",
      "min-h-12 px-4 py-3",
      "transition-[background-color,border-color,color] duration-200 ease-out",
      "hover:bg-[color-mix(in_srgb,var(--ui-ink)_5%,transparent)] hover:text-ui-ink-active",
      "data-[open]:border-[var(--ui-accordion-divider,var(--ui-border))] data-[open]:text-ui-ink-active",
      "focus-visible:z-[1] focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[color-mix(in_oklab,var(--ui-ink)_22%,transparent)]",
      "[&>svg]:transition-transform [&>svg]:duration-200 [&[data-open]>svg]:rotate-180 motion-reduce:[&>svg]:transition-none",
      "motion-reduce:transition-none",
    ],
    panel: [
      "px-4 pb-4 pt-2 text-ui-ink opacity-70",
      "leading-relaxed",
    ],
  },
});
