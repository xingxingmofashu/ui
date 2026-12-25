import { tv } from "tailwind-variants";

export default tv({
  slots: {
    input: [
      "ui-glass box-border w-full min-w-0 appearance-none rounded-[var(--ui-input-radius)]",
      "h-[var(--ui-input-height)] px-[var(--ui-input-padding)] py-0",
      "text-[length:var(--ui-input-font-size)] text-ui-ink",
      "placeholder:text-ui-ink/65",
      "outline-none transition-[border-color,background-color,box-shadow] duration-200 ease-out",
      "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ui-glass-focus",
      "data-disabled:cursor-not-allowed data-disabled:opacity-60",
      "data-readonly:cursor-default",
      "[&::-webkit-search-cancel-button]:appearance-none",
      "[--ui-glass-tone:brightness(1)] [--ui-glass-contrast:1.1]",
      "[--ui-glass-border:color-mix(in_srgb,var(--ui-ink)_18%,transparent)]",
      "[--ui-glass-surface:color-mix(in_srgb,var(--ui-ink)_3%,transparent)]",
      "[--ui-shadow-glass:inset_0_1px_0_rgb(255_255_255/0.45),inset_0_0_0_1px_rgb(255_255_255/0.18),0_1px_2px_rgb(0_0_0/0.08)]",
      "[[data-slot=input-group]_&]:h-full",
      "[[data-slot=input-group]_&]:flex-1",
      "[[data-slot=input-group]_&]:rounded-none",
      "[[data-slot=input-group]_&]:border-0",
      "[[data-slot=input-group]_&]:bg-transparent",
      "[[data-slot=input-group]_&]:p-0",
      "[[data-slot=input-group]_&]:text-[length:inherit]",
      "[[data-slot=input-group]_&]:shadow-none",
      "[[data-slot=input-group]_&]:[backdrop-filter:none]",
      "[[data-slot=input-group]_&]:[-webkit-backdrop-filter:none]",
      "[[data-slot=input-group]_&]:[filter:none]",
      "[[data-slot=input-group]_&]:focus-visible:outline-none",
      "[[data-slot=input-group]_&]:data-disabled:opacity-100",
    ],
    group: [
      "ui-glass ui-glass-highlight group relative isolate flex w-full min-w-0 items-center overflow-hidden",
      "box-border h-[var(--ui-input-height)] gap-[var(--ui-input-gap)] rounded-[var(--ui-input-radius)] px-[var(--ui-input-padding)]",
      "text-[length:var(--ui-input-font-size)] text-ui-ink",
      "outline-none transition-[border-color,background-color,box-shadow] duration-200 ease-out",
      "has-[input:focus-visible]:outline-2 has-[input:focus-visible]:outline-offset-2 has-[input:focus-visible]:outline-ui-glass-focus",
      "data-disabled:cursor-not-allowed data-disabled:opacity-60",
      "data-readonly:cursor-default",
      "[&>*]:relative [&>*]:z-10",
      "[&>span]:shrink-0 [&>span]:text-ui-ink/65",
      "[&>svg]:shrink-0 [&>svg]:text-ui-ink/65",
      "[&_svg]:block [&_svg]:shrink-0",
      "[--ui-glass-tone:brightness(1)] [--ui-glass-contrast:1.1]",
      "[--ui-glass-border:color-mix(in_srgb,var(--ui-ink)_18%,transparent)]",
      "[--ui-glass-surface:color-mix(in_srgb,var(--ui-ink)_3%,transparent)]",
      "[--ui-shadow-glass:inset_0_1px_0_rgb(255_255_255/0.45),inset_0_0_0_1px_rgb(255_255_255/0.18),0_1px_2px_rgb(0_0_0/0.08)]",
    ],
    clear: [
      "inline-flex shrink-0 cursor-pointer items-center justify-center",
      "size-[var(--ui-input-clear-size,22px)] rounded-full border-0 bg-transparent p-0 text-ui-ink opacity-60",
      "transition-[opacity,background-color] duration-150 ease-out hover:bg-ui-ink/10 hover:opacity-100",
      "focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ui-glass-focus",
      "data-disabled:cursor-not-allowed data-disabled:opacity-40",
      "[&_svg]:block [&_svg]:size-[var(--ui-input-clear-icon-size,13px)]",
    ],
  },
  variants: {
    size: {
      xs: {
        input:
          "[--ui-input-height:28px] [--ui-input-radius:8px] [--ui-input-padding:10px] [--ui-input-font-size:0.75rem] [--ui-input-clear-size:20px] [--ui-input-clear-icon-size:12px]",
        group:
          "[--ui-input-height:28px] [--ui-input-radius:8px] [--ui-input-padding:10px] [--ui-input-gap:6px] [--ui-input-font-size:0.75rem] [--ui-input-clear-size:20px] [--ui-input-clear-icon-size:12px]",
      },
      sm: {
        input:
          "[--ui-input-height:32px] [--ui-input-radius:9px] [--ui-input-padding:12px] [--ui-input-font-size:0.75rem] [--ui-input-clear-size:20px] [--ui-input-clear-icon-size:12px]",
        group:
          "[--ui-input-height:32px] [--ui-input-radius:9px] [--ui-input-padding:12px] [--ui-input-gap:7px] [--ui-input-font-size:0.75rem] [--ui-input-clear-size:20px] [--ui-input-clear-icon-size:12px]",
      },
      md: {
        input:
          "[--ui-input-height:36px] [--ui-input-radius:10px] [--ui-input-padding:12px] [--ui-input-font-size:0.875rem] [--ui-input-clear-size:22px] [--ui-input-clear-icon-size:13px]",
        group:
          "[--ui-input-height:36px] [--ui-input-radius:10px] [--ui-input-padding:12px] [--ui-input-gap:8px] [--ui-input-font-size:0.875rem] [--ui-input-clear-size:22px] [--ui-input-clear-icon-size:13px]",
      },
      lg: {
        input:
          "[--ui-input-height:40px] [--ui-input-radius:11px] [--ui-input-padding:14px] [--ui-input-font-size:0.875rem] [--ui-input-clear-size:24px] [--ui-input-clear-icon-size:14px]",
        group:
          "[--ui-input-height:40px] [--ui-input-radius:11px] [--ui-input-padding:14px] [--ui-input-gap:8px] [--ui-input-font-size:0.875rem] [--ui-input-clear-size:24px] [--ui-input-clear-icon-size:14px]",
      },
      xl: {
        input:
          "[--ui-input-height:44px] [--ui-input-radius:12px] [--ui-input-padding:14px] [--ui-input-font-size:1rem] [--ui-input-clear-size:26px] [--ui-input-clear-icon-size:15px]",
        group:
          "[--ui-input-height:44px] [--ui-input-radius:12px] [--ui-input-padding:14px] [--ui-input-gap:10px] [--ui-input-font-size:1rem] [--ui-input-clear-size:26px] [--ui-input-clear-icon-size:15px]",
      },
    },
  },
  defaultVariants: {
    size: "md",
  },
});
