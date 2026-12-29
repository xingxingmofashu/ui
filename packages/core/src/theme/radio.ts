import { tv } from "tailwind-variants";

export default tv({
  slots: {
    root: [
      "group relative isolate",
      "[--ui-background:transparent]",
      "[--ui-input:color-mix(in_srgb,var(--ui-ink)_26%,transparent)]",
      "[&>*:not([data-ui-slot])]:relative [&>*:not([data-ui-slot])]:z-10",
      "focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[color-mix(in_oklab,var(--ui-ink)_22%,transparent)]",
    ],
    glass: [
      "ui-glass",
      "pointer-events-none absolute inset-0 z-0 overflow-hidden rounded-[inherit] border-transparent",
      "[--ui-glass-tone:brightness(1)] [--ui-glass-contrast:1.1]",
      "[--ui-glass-border:color-mix(in_srgb,var(--ui-ink)_26%,transparent)]",
      "[--ui-glass-rim:rgb(255_255_255/0.16)]",
      "[--ui-glass-surface:color-mix(in_srgb,var(--ui-ink)_5%,transparent)]",
      "[--ui-shadow-glass:inset_0_0_0_1px_color-mix(in_srgb,var(--ui-ink)_6%,transparent),0_1px_2px_rgb(0_0_0/0.3)]",
      "[--ui-glass-rim-inset:2px]",
    ],
    overlay: "ui-glass-rim",
    indicator: "",
    group: "",
  },
});
