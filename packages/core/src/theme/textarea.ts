import { tv } from "tailwind-variants";

export default tv({
  slots: {
    root: [
      "relative block w-full min-w-0 rounded-[var(--ui-textarea-radius)] text-ui-ink",
      "has-[:disabled]:opacity-60",
      "[[data-slot=input-group]_&]:contents",
      "[[data-slot=input-group]_&]:has-[:disabled]:opacity-100",
      "[--ui-glass-tone:brightness(1)] [--ui-glass-contrast:1.1]",
      "[--ui-glass-border:color-mix(in_srgb,var(--ui-ink)_18%,transparent)]",
      "[--ui-glass-surface:color-mix(in_srgb,var(--ui-ink)_3%,transparent)]",
      "[--ui-glass-rim:color-mix(in_srgb,var(--ui-ink)_10%,transparent)]",
      "[--ui-glass-rim-inset:4px] [--ui-glass-rim-blur:2px]",
      "[--ui-shadow-glass:inset_0_1px_0_rgb(255_255_255/0.45),inset_0_0_0_1px_rgb(255_255_255/0.18),0_1px_2px_rgb(0_0_0/0.08)]",
    ],
    glass: [
      "ui-glass ui-glass-highlight pointer-events-none absolute inset-0 z-0 overflow-hidden rounded-[inherit]",
      "[[data-slot=input-group]_&]:hidden",
    ],
    overlay: "ui-glass-rim",
    textarea: [
      "relative z-[1] block w-full min-w-0 appearance-none rounded-[var(--ui-textarea-radius)] border-0 bg-transparent",
      "min-h-[var(--ui-textarea-min-height)] px-[var(--ui-textarea-padding)] py-[var(--ui-textarea-padding-y)]",
      "text-[length:var(--ui-textarea-font-size)] leading-relaxed text-ui-ink",
      "placeholder:text-ui-ink/65",
      "outline-none transition-[border-color,background-color,box-shadow] duration-200 ease-out",
      "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ui-glass-focus",
      "data-disabled:cursor-not-allowed data-readonly:cursor-default",
      "resize-y",
      "[[data-slot=input-group]_&]:h-full",
      "[[data-slot=input-group]_&]:min-h-0",
      "[[data-slot=input-group]_&]:flex-1",
      "[[data-slot=input-group]_&]:rounded-none",
      "[[data-slot=input-group]_&]:px-0",
      "[[data-slot=input-group]_&]:py-1",
      "[[data-slot=input-group]_&]:text-[length:inherit]",
      "[[data-slot=input-group]_&]:focus-visible:outline-none",
    ],
  },
  variants: {
    size: {
      xs: {
        root: "[--ui-textarea-radius:9px] [--ui-textarea-min-height:64px] [--ui-textarea-padding:10px] [--ui-textarea-padding-y:7px] [--ui-textarea-font-size:0.75rem]",
      },
      sm: {
        root: "[--ui-textarea-radius:10px] [--ui-textarea-min-height:72px] [--ui-textarea-padding:12px] [--ui-textarea-padding-y:8px] [--ui-textarea-font-size:0.75rem]",
      },
      md: {
        root: "[--ui-textarea-radius:12px] [--ui-textarea-min-height:92px] [--ui-textarea-padding:14px] [--ui-textarea-padding-y:10px] [--ui-textarea-font-size:0.875rem]",
      },
      lg: {
        root: "[--ui-textarea-radius:13px] [--ui-textarea-min-height:104px] [--ui-textarea-padding:16px] [--ui-textarea-padding-y:12px] [--ui-textarea-font-size:0.875rem]",
      },
      xl: {
        root: "[--ui-textarea-radius:14px] [--ui-textarea-min-height:116px] [--ui-textarea-padding:18px] [--ui-textarea-padding-y:14px] [--ui-textarea-font-size:1rem]",
      },
    },
  },
  defaultVariants: {
    size: "md",
  },
});
