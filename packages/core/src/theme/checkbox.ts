import { tv } from "tailwind-variants";

export default tv({
  slots: {
    root: [
      "ui-glass relative inline-flex shrink-0 cursor-pointer items-center justify-center overflow-hidden box-border",
      "size-[var(--ui-checkbox-size)] rounded-[var(--ui-checkbox-radius)] p-0 text-ui-surface",
      "[filter:none]",
      "transition-[background-color,border-color,scale,box-shadow] duration-150 ease-out",
      "active:scale-95 motion-reduce:transition-none motion-reduce:active:scale-100",
      "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ui-glass-focus",
      "data-disabled:cursor-not-allowed data-disabled:opacity-50",
      "data-readonly:cursor-default",
      "data-invalid:border-ui-danger",
      "data-checked:border-ui-ink data-checked:bg-ui-ink data-checked:shadow-none",
      "data-indeterminate:border-ui-ink data-indeterminate:bg-ui-ink data-indeterminate:shadow-none",
      "[--ui-glass-tone:brightness(1)] [--ui-glass-contrast:1.1]",
      "[--ui-glass-border:color-mix(in_srgb,var(--ui-ink)_20%,transparent)]",
      "[--ui-glass-surface:color-mix(in_srgb,var(--ui-ink)_4%,transparent)]",
      "[--ui-shadow-glass:inset_0_1px_0_rgb(255_255_255/0.55),inset_0_0_0_1px_rgb(255_255_255/0.25),0_1px_2px_rgb(0_0_0/0.12)]",
    ],
    indicator: [
      "pointer-events-none inline-flex items-center justify-center text-current",
      "transition-[opacity,scale] duration-150 ease-out",
      "data-starting-style:scale-50 data-starting-style:opacity-0",
      "data-ending-style:scale-50 data-ending-style:opacity-0",
      "data-unchecked:scale-50 data-unchecked:opacity-0",
      "motion-reduce:transition-none",
      "[&_svg]:block [&_svg]:size-[var(--ui-checkbox-icon-size)] [&_svg]:stroke-[3]",
    ],
    group: "flex min-w-0 flex-col gap-2.5",
  },
  variants: {
    size: {
      xs: {
        root: "[--ui-checkbox-size:16px] [--ui-checkbox-radius:5px] [--ui-checkbox-icon-size:10px]",
      },
      sm: {
        root: "[--ui-checkbox-size:18px] [--ui-checkbox-radius:6px] [--ui-checkbox-icon-size:11px]",
      },
      md: {
        root: "[--ui-checkbox-size:20px] [--ui-checkbox-radius:7px] [--ui-checkbox-icon-size:12px]",
      },
      lg: {
        root: "[--ui-checkbox-size:24px] [--ui-checkbox-radius:8px] [--ui-checkbox-icon-size:15px]",
      },
      xl: {
        root: "[--ui-checkbox-size:28px] [--ui-checkbox-radius:9px] [--ui-checkbox-icon-size:18px]",
      },
    },
  },
  defaultVariants: {
    size: "md",
  },
});
