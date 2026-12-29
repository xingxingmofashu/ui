import { tv } from "tailwind-variants";

export default tv({
  slots: {
    root: [
      "relative isolate",
      "[&:not([data-disabled]):hover>[data-ui-slot=glass]]:[--ui-glass-surface:var(--ui-glass-surface-hover)]",
      "[&:not([data-disabled]):active>[data-ui-slot=glass]]:[--ui-glass-surface:var(--ui-glass-surface-active)]",
      "[&:not([data-disabled]):hover:active>[data-ui-slot=glass]]:[--ui-glass-surface:var(--ui-glass-surface-active)]",
      "[&:not([data-disabled]):active]:scale-[0.97]",
    ],
    glass: [
      "ui-glass ui-glass-inner ui-glass-highlight",
      "pointer-events-none absolute inset-0 -z-10 overflow-hidden rounded-[inherit]",
    ],
    overlay: "ui-glass-rim",
  },
});
