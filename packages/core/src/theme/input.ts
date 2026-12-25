import { tv } from "tailwind-variants";

export default tv({
  slots: {
    root: [
      "group relative block w-full min-w-0 rounded-[var(--ui-input-radius)] text-ui-ink",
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
    input: [
      "relative z-[1] block h-[var(--ui-input-height)] w-full min-w-0 appearance-none rounded-[var(--ui-input-radius)] border-0 bg-transparent py-0 px-[var(--ui-input-padding)]",
      "text-[length:var(--ui-input-font-size)] text-ui-ink",
      "placeholder:text-ui-ink/65",
      "outline-none transition-[border-color,background-color,box-shadow] duration-200 ease-out",
      "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ui-glass-focus",
      "data-disabled:cursor-not-allowed data-readonly:cursor-default",
      "[&::-webkit-search-cancel-button]:appearance-none",
      "[[data-slot=input-group]_&]:h-full",
      "[[data-slot=input-group]_&]:flex-1",
      "[[data-slot=input-group]_&]:rounded-none",
      "[[data-slot=input-group]_&]:px-0",
      "[[data-slot=input-group]_&]:text-[length:inherit]",
      "[[data-slot=input-group]_&]:focus-visible:outline-none",
    ],
    group: [
      "relative isolate flex w-full min-w-0 items-center overflow-hidden",
      "box-border h-[var(--ui-input-height)] gap-[var(--ui-input-gap)] rounded-[var(--ui-input-radius)] px-[var(--ui-input-padding)]",
      "text-[length:var(--ui-input-font-size)] text-ui-ink",
      "outline-none transition-[border-color,background-color,box-shadow] duration-200 ease-out",
      "has-[input:focus-visible]:outline-2 has-[input:focus-visible]:outline-offset-2 has-[input:focus-visible]:outline-ui-glass-focus",
      "has-[textarea:focus-visible]:outline-2 has-[textarea:focus-visible]:outline-offset-2 has-[textarea:focus-visible]:outline-ui-glass-focus",
      "data-disabled:cursor-not-allowed data-disabled:opacity-60",
      "data-readonly:cursor-default",
      "[&>*:not([data-ui-slot])]:relative [&>*:not([data-ui-slot])]:z-10",
      "[&>span:not([data-ui-slot])]:shrink-0 [&>span:not([data-ui-slot])]:text-ui-ink/65",
      "[&>svg]:shrink-0 [&>svg]:text-ui-ink/65",
      "[&_svg]:block [&_svg]:shrink-0",
      "[--ui-glass-tone:brightness(1)] [--ui-glass-contrast:1.1]",
      "[--ui-glass-border:color-mix(in_srgb,var(--ui-ink)_18%,transparent)]",
      "[--ui-glass-surface:color-mix(in_srgb,var(--ui-ink)_3%,transparent)]",
      "[--ui-glass-rim:color-mix(in_srgb,var(--ui-ink)_10%,transparent)]",
      "[--ui-glass-rim-inset:4px] [--ui-glass-rim-blur:2px]",
      "[--ui-shadow-glass:inset_0_1px_0_rgb(255_255_255/0.45),inset_0_0_0_1px_rgb(255_255_255/0.18),0_1px_2px_rgb(0_0_0/0.08)]",
    ],
    groupGlass: [
      "ui-glass ui-glass-highlight pointer-events-none absolute inset-0 z-0 overflow-hidden rounded-[inherit]",
    ],
    groupOverlay: "ui-glass-rim",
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
        root: "[--ui-input-height:28px] [--ui-input-radius:8px] [--ui-input-padding:10px] [--ui-input-font-size:0.75rem] [--ui-input-clear-size:20px] [--ui-input-clear-icon-size:12px]",
        group:
          "[--ui-input-height:28px] [--ui-input-radius:8px] [--ui-input-padding:10px] [--ui-input-gap:6px] [--ui-input-font-size:0.75rem] [--ui-input-clear-size:20px] [--ui-input-clear-icon-size:12px]",
      },
      sm: {
        root: "[--ui-input-height:32px] [--ui-input-radius:9px] [--ui-input-padding:12px] [--ui-input-font-size:0.75rem] [--ui-input-clear-size:20px] [--ui-input-clear-icon-size:12px]",
        group:
          "[--ui-input-height:32px] [--ui-input-radius:9px] [--ui-input-padding:12px] [--ui-input-gap:7px] [--ui-input-font-size:0.75rem] [--ui-input-clear-size:20px] [--ui-input-clear-icon-size:12px]",
      },
      md: {
        root: "[--ui-input-height:36px] [--ui-input-radius:10px] [--ui-input-padding:12px] [--ui-input-font-size:0.875rem] [--ui-input-clear-size:22px] [--ui-input-clear-icon-size:13px]",
        group:
          "[--ui-input-height:36px] [--ui-input-radius:10px] [--ui-input-padding:12px] [--ui-input-gap:8px] [--ui-input-font-size:0.875rem] [--ui-input-clear-size:22px] [--ui-input-clear-icon-size:13px]",
      },
      lg: {
        root: "[--ui-input-height:40px] [--ui-input-radius:11px] [--ui-input-padding:14px] [--ui-input-font-size:0.875rem] [--ui-input-clear-size:24px] [--ui-input-clear-icon-size:14px]",
        group:
          "[--ui-input-height:40px] [--ui-input-radius:11px] [--ui-input-padding:14px] [--ui-input-gap:8px] [--ui-input-font-size:0.875rem] [--ui-input-clear-size:24px] [--ui-input-clear-icon-size:14px]",
      },
      xl: {
        root: "[--ui-input-height:44px] [--ui-input-radius:12px] [--ui-input-padding:14px] [--ui-input-font-size:1rem] [--ui-input-clear-size:26px] [--ui-input-clear-icon-size:15px]",
        group:
          "[--ui-input-height:44px] [--ui-input-radius:12px] [--ui-input-padding:14px] [--ui-input-gap:10px] [--ui-input-font-size:1rem] [--ui-input-clear-size:26px] [--ui-input-clear-icon-size:15px]",
      },
    },
  },
  defaultVariants: {
    size: "md",
  },
});
