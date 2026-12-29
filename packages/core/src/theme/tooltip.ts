import { tv } from "tailwind-variants";

export default tv({
  slots: {
    popup: [
      "relative isolate flex items-center gap-1.5",
      "text-ui-ink",
      "bg-transparent",
    ],
    glass: [
      "ui-glass ui-glass-overlay ui-glass-inner ui-glass-highlight",
      "pointer-events-none absolute inset-0 -z-10 overflow-hidden rounded-[inherit]",
    ],
    overlay: "ui-glass-rim",
    shortcut: "opacity-60",
    arrow: [
      "pointer-events-none absolute z-[1] size-2 rotate-45",
      "border-ui-glass-border bg-ui-glass-overlay-surface",
      "drop-shadow-[0_1px_1px_rgb(0_0_0/0.12)]",
      "data-[side=bottom]:-top-[4px] data-[side=bottom]:border-t data-[side=bottom]:border-l",
      "data-[side=top]:-bottom-[4px] data-[side=top]:border-r data-[side=top]:border-b",
      "data-[side=left]:-right-[4px] data-[side=left]:border-t data-[side=left]:border-r",
      "data-[side=right]:-left-[4px] data-[side=right]:border-b data-[side=right]:border-l",
      "data-[side=bottom]:[clip-path:polygon(0_0,100%_0,0_100%)]",
      "data-[side=top]:[clip-path:polygon(100%_0,100%_100%,0_100%)]",
      "data-[side=left]:[clip-path:polygon(0_0,100%_0,100%_100%)]",
      "data-[side=right]:[clip-path:polygon(0_0,0_100%,100%_100%)]",
    ],
  },
});
