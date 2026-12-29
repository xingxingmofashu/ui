import { tv } from "tailwind-variants";

const glass = [
  "ui-glass ui-glass-highlight",
  "pointer-events-none absolute inset-0 -z-10 overflow-hidden rounded-[inherit] border-transparent",
  "[--ui-glass-tone:brightness(1)] [--ui-glass-contrast:1.1]",
  "[--ui-glass-border:color-mix(in_srgb,var(--ui-ink)_18%,transparent)]",
  "[--ui-glass-surface:color-mix(in_srgb,var(--ui-ink)_3%,transparent)]",
  "[--ui-glass-rim:color-mix(in_srgb,var(--ui-ink)_10%,transparent)]",
  "[--ui-shadow-glass:inset_0_1px_0_rgb(255_255_255/0.45),inset_0_0_0_1px_rgb(255_255_255/0.18),0_1px_2px_rgb(0_0_0/0.08)]",
  "[--ui-glass-rim-inset:4px] [--ui-glass-rim-blur:2px]",
];

export default tv({
  slots: {
    root: [
      "group relative isolate block w-full min-w-0 rounded-[var(--ui-radius)]",
      "has-[:disabled]:opacity-50",
      "[[data-slot=input-group]_&]:contents",
    ],
    glass: [...glass, "[[data-slot=input-group]_&]:hidden"],
    overlay: "ui-glass-rim",
    textarea: [
      "block",
      "p-[calc(var(--ui-spacing)*3)]",
      "[[data-slot=input-group]_&]:p-0",
      "[--ui-background:transparent]",
      "data-disabled:opacity-100",
      "focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[color-mix(in_oklab,var(--ui-ink)_22%,transparent)]",
      "[[data-slot=input-group]_&]:focus-visible:outline-none",
    ],
  },
});
