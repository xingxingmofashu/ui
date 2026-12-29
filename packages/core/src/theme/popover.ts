import { tv } from "tailwind-variants";

export default tv({
  slots: {
    popup: "isolate",
    glass: [
      "ui-glass ui-glass-overlay ui-glass-inner ui-glass-highlight",
      "pointer-events-none absolute inset-0 -z-10 overflow-hidden rounded-[inherit]",
    ],
    overlay: "ui-glass-rim",
    title: "",
    description: "",
    shortcut: "",
    arrow: [
      "pointer-events-none absolute block size-3",
      "drop-shadow-[0_1px_2px_rgb(0_0_0/0.2)]",
      "before:absolute before:left-0 before:top-0 before:size-0 before:border-x-[6px] before:border-t-[5px] before:border-x-transparent before:border-t-ui-glass-border before:content-['']",
      "after:absolute after:left-[1px] after:top-0 after:size-0 after:border-x-[5px] after:border-t-[4px] after:border-x-transparent after:border-t-ui-glass-overlay-surface after:content-['']",
      "data-[side=bottom]:rotate-180",
      "data-[side=left]:-rotate-90",
      "data-[side=right]:rotate-90",
      "data-[side=top]:-bottom-[10px]",
      "data-[side=bottom]:-top-[10px]",
      "data-[side=left]:-right-[10px]",
      "data-[side=right]:-left-[10px]",
    ],
  },
});
