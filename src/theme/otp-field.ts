import { tv } from "tailwind-variants";

export default tv({
  slots: {
    root: [
      "group/otp flex w-fit max-w-full min-w-0 items-center text-ui-ink",
      "gap-[var(--ui-otp-gap)]",
      "data-[disabled]:cursor-not-allowed",
      "data-[readonly]:cursor-default",
    ],
    slot: [
      "relative isolate inline-flex size-[var(--ui-otp-slot-size)] shrink-0 items-center justify-center",
      "rounded-[var(--ui-otp-radius)] bg-transparent text-inherit",
      "group-data-[disabled]/otp:opacity-60",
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
    input: [
      "relative z-[1] size-full min-w-0 appearance-none rounded-[inherit] border-0 bg-transparent p-0",
      "text-center font-mono font-medium text-ui-ink tabular-nums",
      "outline-none focus:outline-none",
      "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ui-glass-focus",
      "disabled:cursor-not-allowed",
    ],
  },
  variants: {
    size: {
      xs: {
        root: "text-xs [--ui-otp-slot-size:28px] [--ui-otp-radius:8px] [--ui-otp-gap:4px]",
      },
      sm: {
        root: "text-xs [--ui-otp-slot-size:32px] [--ui-otp-radius:9px] [--ui-otp-gap:5px]",
      },
      md: {
        root: "text-sm [--ui-otp-slot-size:36px] [--ui-otp-radius:10px] [--ui-otp-gap:6px]",
      },
      lg: {
        root: "text-sm [--ui-otp-slot-size:40px] [--ui-otp-radius:11px] [--ui-otp-gap:7px]",
      },
      xl: {
        root: "text-base [--ui-otp-slot-size:44px] [--ui-otp-radius:12px] [--ui-otp-gap:8px]",
      },
    },
  },
  defaultVariants: {
    size: "md",
  },
});
