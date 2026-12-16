import { tv } from "tailwind-variants";

const stepper = [
  "relative z-[1] inline-flex size-[var(--ui-number-field-button-size)] shrink-0 items-center justify-center",
  "cursor-pointer rounded-full border-0 bg-transparent p-0 text-ui-ink select-none",
  "transition-colors duration-150 ease-out hover:bg-ui-ink/10 active:bg-ui-ink/15",
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ui-glass-focus",
  "disabled:pointer-events-none disabled:opacity-40 disabled:hover:bg-transparent",
  "data-[disabled]:pointer-events-none data-[disabled]:opacity-40 data-[disabled]:hover:bg-transparent",
  "motion-reduce:transition-none",
  "[&_svg]:block [&_svg]:size-[55%] [&_svg]:shrink-0",
];

export default tv({
  slots: {
    root: [
      "group/number-field w-full min-w-0 text-ui-ink",
      "data-[disabled]:cursor-not-allowed",
      "data-[readonly]:cursor-default",
    ],
    control: [
      "relative isolate flex w-full min-w-0 items-center overflow-hidden",
      "h-[var(--ui-number-field-height)] rounded-[var(--ui-number-field-radius)]",
      "gap-[var(--ui-number-field-gap)] p-[var(--ui-number-field-padding)]",
      "bg-transparent text-inherit",
      "[--ui-number-field-button-size:calc(var(--ui-number-field-height)_-_2*var(--ui-number-field-padding))]",
      "group-data-[disabled]/number-field:opacity-60",
      "group-data-[disabled]/number-field:cursor-not-allowed",
      "group-data-[readonly]/number-field:cursor-default",
      "group-focus-within:outline-2 group-focus-within:outline-offset-2 group-focus-within:outline-ui-glass-focus",
    ],
    glass: [
      "ui-glass ui-glass-highlight",
      "pointer-events-none absolute inset-0 z-0 overflow-hidden rounded-[inherit]",
      "[--ui-glass-tone:brightness(1)] [--ui-glass-contrast:1.1]",
      "[--ui-glass-border:color-mix(in_srgb,var(--ui-ink)_18%,transparent)]",
      "[--ui-glass-surface:color-mix(in_srgb,var(--ui-ink)_3%,transparent)]",
      "[--ui-glass-rim:color-mix(in_srgb,var(--ui-ink)_10%,transparent)]",
      "[--ui-shadow-glass:inset_0_1px_0_rgb(255_255_255/0.45),inset_0_0_0_1px_rgb(255_255_255/0.18),0_1px_2px_rgb(0_0_0/0.08)]",
      "[--ui-glass-rim-inset:4px] [--ui-glass-rim-blur:2px]",
    ],
    overlay: "ui-glass-rim",
    decrement: stepper,
    input: [
      "relative z-[1] h-full min-w-0 flex-1 appearance-none border-0 bg-transparent p-0",
      "text-center font-mono text-ui-ink tabular-nums",
      "outline-none focus:outline-none",
      "disabled:cursor-not-allowed",
    ],
    increment: stepper,
  },
  variants: {
    size: {
      xs: {
        root: "text-xs",
        control:
          "[--ui-number-field-height:28px] [--ui-number-field-radius:8px] [--ui-number-field-padding:3px] [--ui-number-field-gap:4px]",
      },
      sm: {
        root: "text-xs",
        control:
          "[--ui-number-field-height:32px] [--ui-number-field-radius:9px] [--ui-number-field-padding:4px] [--ui-number-field-gap:5px]",
      },
      md: {
        root: "text-sm",
        control:
          "[--ui-number-field-height:36px] [--ui-number-field-radius:10px] [--ui-number-field-padding:4px] [--ui-number-field-gap:6px]",
      },
      lg: {
        root: "text-sm",
        control:
          "[--ui-number-field-height:40px] [--ui-number-field-radius:11px] [--ui-number-field-padding:5px] [--ui-number-field-gap:6px]",
      },
      xl: {
        root: "text-base",
        control:
          "[--ui-number-field-height:44px] [--ui-number-field-radius:12px] [--ui-number-field-padding:5px] [--ui-number-field-gap:8px]",
      },
    },
  },
  defaultVariants: {
    size: "md",
  },
});
