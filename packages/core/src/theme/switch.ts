import { tv } from "tailwind-variants";

export default tv({
  slots: {
    root: [
      "ui-glass ui-glass-highlight relative inline-flex shrink-0 cursor-pointer items-center overflow-hidden rounded-full box-border",
      "h-[var(--ui-switch-height)] w-[var(--ui-switch-width)] p-[var(--ui-switch-pad)]",
      "[filter:none]",
      "transition-[background-color,border-color,scale,box-shadow] duration-200 ease-out",
      "active:scale-[0.97] motion-reduce:transition-none motion-reduce:active:scale-100",
      "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ui-glass-focus",
      "data-disabled:cursor-not-allowed data-disabled:opacity-50",
      "data-readonly:cursor-default",
      "data-invalid:border-ui-danger",
      "data-checked:border-ui-ink data-checked:bg-ui-ink data-checked:shadow-none",
      "[--ui-glass-tone:brightness(1)] [--ui-glass-contrast:1.1]",
      "[--ui-glass-glare-stop:20%] [--ui-glass-highlight-blur:4px]",
      "[--ui-glass-border:color-mix(in_srgb,var(--ui-ink)_20%,transparent)]",
      "[--ui-glass-surface:color-mix(in_srgb,var(--ui-ink)_7%,transparent)]",
      "[--ui-shadow-glass:inset_0_1px_0_rgb(255_255_255/0.45),inset_0_0_0_1px_rgb(255_255_255/0.18),0_1px_2px_rgb(0_0_0/0.10)]",
    ],
    thumb: [
      "pointer-events-none relative z-10 block shrink-0 rounded-full",
      "size-[var(--ui-switch-thumb)] bg-ui-surface",
      "border border-ui-glass-border",
      "shadow-[0_1px_3px_rgb(0_0_0/0.22),inset_0_1px_0_rgb(255_255_255/0.75)]",
      "transition-[translate,background-color,box-shadow] duration-200 ease-[cubic-bezier(0.25,0.1,0.25,1)]",
      "data-checked:translate-x-[var(--ui-switch-travel)]",
      "rtl:data-checked:-translate-x-[var(--ui-switch-travel)]",
      "data-disabled:opacity-90",
      "motion-reduce:transition-none",
      "[&_svg]:block [&_svg]:size-3",
    ],
  },
  variants: {
    size: {
      xs: {
        root: "[--ui-switch-width:32px] [--ui-switch-height:18px] [--ui-switch-pad:2px] [--ui-switch-thumb:12px] [--ui-switch-travel:14px]",
      },
      sm: {
        root: "[--ui-switch-width:36px] [--ui-switch-height:22px] [--ui-switch-pad:2px] [--ui-switch-thumb:16px] [--ui-switch-travel:14px]",
      },
      md: {
        root: "[--ui-switch-width:44px] [--ui-switch-height:26px] [--ui-switch-pad:2px] [--ui-switch-thumb:20px] [--ui-switch-travel:18px]",
      },
      lg: {
        root: "[--ui-switch-width:52px] [--ui-switch-height:30px] [--ui-switch-pad:3px] [--ui-switch-thumb:22px] [--ui-switch-travel:22px]",
      },
      xl: {
        root: "[--ui-switch-width:60px] [--ui-switch-height:34px] [--ui-switch-pad:3px] [--ui-switch-thumb:26px] [--ui-switch-travel:26px]",
      },
    },
  },
  defaultVariants: {
    size: "md",
  },
});
