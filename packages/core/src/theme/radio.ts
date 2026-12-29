import { tv } from "tailwind-variants";

export default tv({
  slots: {
    root: [
      "ui-glass relative inline-flex shrink-0 cursor-pointer items-center justify-center overflow-hidden box-border rounded-full p-0",
      "size-[var(--ui-radio-size)]",
      "[filter:none]",
      "transition-[background-color,border-color,scale,box-shadow] duration-150 ease-out",
      "active:scale-95 motion-reduce:transition-none motion-reduce:active:scale-100",
      "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ui-glass-focus",
      "data-disabled:cursor-not-allowed data-disabled:opacity-50",
      "data-readonly:cursor-default",
      "data-invalid:border-ui-danger",
      "data-checked:border-ui-ink",
      "[--ui-glass-tone:brightness(1)] [--ui-glass-contrast:1.1]",
      "[--ui-glass-border:color-mix(in_srgb,var(--ui-ink)_20%,transparent)]",
      "[--ui-glass-surface:color-mix(in_srgb,var(--ui-ink)_4%,transparent)]",
      "[--ui-shadow-glass:inset_0_1px_0_rgb(255_255_255/0.55),inset_0_0_0_1px_rgb(255_255_255/0.25),0_1px_2px_rgb(0_0_0/0.12)]",
    ],
    indicator: [
      "pointer-events-none inline-flex items-center justify-center rounded-full bg-ui-ink",
      "size-[var(--ui-radio-dot-size)] text-ui-ink",
      "transition-[opacity,scale] duration-150 ease-out",
      "data-starting-style:scale-50 data-starting-style:opacity-0",
      "data-ending-style:scale-50 data-ending-style:opacity-0",
      "data-unchecked:scale-50 data-unchecked:opacity-0",
      "motion-reduce:transition-none",
      "[&_svg]:block [&_svg]:size-[var(--ui-radio-dot-size)]",
    ],
    group: "flex min-w-0 flex-col gap-2.5",
  },
  variants: {
    size: {
      xs: {
        root: "[--ui-radio-size:16px] [--ui-radio-dot-size:6px]",
      },
      sm: {
        root: "[--ui-radio-size:18px] [--ui-radio-dot-size:7px]",
      },
      md: {
        root: "[--ui-radio-size:20px] [--ui-radio-dot-size:8px]",
      },
      lg: {
        root: "[--ui-radio-size:24px] [--ui-radio-dot-size:10px]",
      },
      xl: {
        root: "[--ui-radio-size:28px] [--ui-radio-dot-size:12px]",
      },
    },
  },
  defaultVariants: {
    size: "md",
  },
});
