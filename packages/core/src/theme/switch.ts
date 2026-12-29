import { tv } from "tailwind-variants";

export default tv({
  slots: {
    root: [
      "relative isolate",
      "[--ui-muted:color-mix(in_srgb,var(--ui-ink)_20%,transparent)]",
      "[--ui-input:transparent]",
      "[background-image:linear-gradient(180deg,rgb(255_255_255/0.14),transparent_55%)]",
      "[box-shadow:inset_0_1px_1px_rgb(255_255_255/0.3),inset_0_-1px_2px_rgb(0_0_0/0.14)]",
      "focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[color-mix(in_oklab,var(--ui-ink)_22%,transparent)]",
    ],
    thumb: [
      "bg-ui-surface",
      "[box-shadow:0_1px_3px_rgb(0_0_0/0.22),inset_0_0_0_1px_rgb(255_255_255/0.5),inset_0_1px_1px_rgb(255_255_255/0.65),inset_0_-1px_2px_rgb(0_0_0/0.08)]",
    ],
  },
});
