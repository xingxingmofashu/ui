import { tv } from "tailwind-variants";

export default tv({
  slots: {
    root: [
      "group/combobox flex w-full min-w-0 flex-col gap-1.5 text-ui-ink",
      "data-[disabled]:cursor-not-allowed",
    ],
    label:
      "w-fit font-medium text-ui-ink group-data-[disabled]/combobox:opacity-60",
    control: [
      "group/combobox-control relative isolate flex w-full min-w-0 items-center",
      "h-[var(--ui-combobox-height)] rounded-[var(--ui-combobox-radius)]",
      "gap-[var(--ui-combobox-gap)] px-[var(--ui-combobox-padding)]",
      "bg-transparent text-inherit",
      "[--ui-combobox-action-size:calc(var(--ui-combobox-height)_-_8px)]",
      "group-data-[multiple]/combobox:h-auto group-data-[multiple]/combobox:min-h-[var(--ui-combobox-height)] group-data-[multiple]/combobox:flex-wrap group-data-[multiple]/combobox:gap-1.5 group-data-[multiple]/combobox:px-2 group-data-[multiple]/combobox:py-1.5",
      "focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-ui-glass-focus",
      "group-data-[disabled]/combobox:cursor-not-allowed group-data-[disabled]/combobox:opacity-60",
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
      "relative z-[1] h-full min-w-0 flex-1 appearance-none border-0 bg-transparent p-0",
      "text-ui-ink outline-none focus:outline-none",
      "placeholder:text-ui-ink/65",
      "disabled:cursor-not-allowed",
      "group-data-[multiple]/combobox:h-6 group-data-[multiple]/combobox:min-w-16 group-data-[multiple]/combobox:basis-16",
    ],
    clear: [
      "relative z-[1] inline-flex size-[var(--ui-combobox-action-size)] shrink-0 cursor-pointer items-center justify-center",
      "rounded-full border-0 bg-transparent p-0 text-ui-ink/70",
      "transition-colors duration-150 ease-out hover:bg-ui-ink/10 active:bg-ui-ink/15",
      "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ui-glass-focus",
      "disabled:pointer-events-none disabled:opacity-40 data-[disabled]:pointer-events-none data-[disabled]:opacity-40",
      "motion-reduce:transition-none",
      "[&_svg]:block [&_svg]:size-[var(--ui-combobox-icon-size)] [&_svg]:shrink-0",
    ],
    trigger: [
      "relative z-[1] inline-flex size-[var(--ui-combobox-action-size)] shrink-0 cursor-pointer items-center justify-center",
      "rounded-full border-0 bg-transparent p-0 text-ui-ink/70",
      "transition-colors duration-150 ease-out hover:bg-ui-ink/10 active:bg-ui-ink/15",
      "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ui-glass-focus",
      "disabled:pointer-events-none disabled:opacity-40 data-[disabled]:pointer-events-none data-[disabled]:opacity-40",
      "motion-reduce:transition-none",
      "[&_svg]:block [&_svg]:size-[var(--ui-combobox-icon-size)] [&_svg]:shrink-0 [&_svg]:transition-transform [&_svg]:duration-200",
      "data-[popup-open]:[&_svg]:rotate-180 motion-reduce:[&_svg]:transition-none",
    ],
    description:
      "text-ui-ink opacity-70 group-data-[disabled]/combobox:opacity-50",
    chips: "flex min-h-6 min-w-0 flex-1 flex-wrap items-center gap-1.5",
    chip: [
      "ui-glass-chip group/chip inline-flex min-h-6 max-w-full cursor-default select-none items-center gap-1",
      "overflow-hidden rounded-full py-0 pl-2 pr-1 text-xs leading-none text-ui-ink outline-none",
      "focus-within:bg-ui-ink/10 focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-ui-glass-focus",
      "data-[highlighted]:bg-ui-ink/10 data-[disabled]:opacity-45",
    ],
    chipLabel: "min-w-0 truncate",
    chipRemove: [
      "inline-flex size-4 shrink-0 cursor-pointer items-center justify-center rounded-full border-0 bg-transparent p-0 text-ui-ink/70",
      "transition-colors duration-150 ease-out hover:bg-ui-ink/10 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-ui-glass-focus",
      "disabled:pointer-events-none disabled:opacity-40 data-[disabled]:pointer-events-none data-[disabled]:opacity-40",
      "motion-reduce:transition-none",
      "[&_svg]:block [&_svg]:size-3 [&_svg]:shrink-0",
    ],
    positioner: "z-50 outline-none",
    popup: [
      "relative isolate min-w-[var(--anchor-width)] max-w-[min(24rem,var(--available-width))]",
      "rounded-2xl p-1.5 text-ui-ink outline-none",
      "transition-[opacity,scale] duration-150 ease-out",
      "data-[starting-style]:scale-95 data-[starting-style]:opacity-0",
      "data-[ending-style]:scale-95 data-[ending-style]:opacity-0",
      "data-[side=top]:origin-bottom data-[side=bottom]:origin-top",
      "data-[side=left]:origin-right data-[side=right]:origin-left",
      "ltr:data-[side=inline-start]:origin-right ltr:data-[side=inline-end]:origin-left",
      "rtl:data-[side=inline-start]:origin-left rtl:data-[side=inline-end]:origin-right",
      "motion-reduce:transition-none",
    ],
    popupGlass: [
      "ui-glass ui-glass-overlay ui-glass-inner ui-glass-highlight",
      "pointer-events-none absolute inset-0 z-0 overflow-hidden rounded-[inherit]",
    ],
    popupOverlay: "ui-glass-rim",
    empty:
      "relative z-10 px-2.5 py-4 text-center text-sm text-ui-ink/70 data-[empty]:block",
    list: [
      "relative z-10 flex min-w-0 flex-col gap-0.5",
      "max-h-[min(24rem,var(--available-height))] overflow-y-auto scroll-py-2",
      "data-[empty]:p-0",
    ],
    group: "flex min-w-0 flex-col gap-0.5",
    groupLabel:
      "px-2.5 pb-0.5 pt-1 text-xs font-medium text-ui-ink/70",
    item: [
      "relative flex min-h-8 cursor-default select-none items-center gap-2 rounded-xl px-2.5",
      "text-sm text-ui-ink outline-none",
      "data-[highlighted]:bg-ui-ink/10",
      "data-[selected]:font-medium",
      "data-[disabled]:pointer-events-none data-[disabled]:opacity-45",
    ],
    itemIndicator: [
      "inline-flex size-4 shrink-0 items-center justify-center",
      "opacity-0 transition-opacity data-[selected]:opacity-100",
      "[&_svg]:size-4 [&_svg]:shrink-0",
    ],
    itemText: "min-w-0 flex-1 truncate",
  },
  variants: {
    size: {
      xs: {
        root: "gap-1 text-xs",
        control:
          "[--ui-combobox-height:28px] [--ui-combobox-radius:8px] [--ui-combobox-padding:8px] [--ui-combobox-gap:4px] [--ui-combobox-icon-size:16px]",
      },
      sm: {
        root: "gap-1 text-xs",
        control:
          "[--ui-combobox-height:32px] [--ui-combobox-radius:9px] [--ui-combobox-padding:10px] [--ui-combobox-gap:5px] [--ui-combobox-icon-size:16px]",
      },
      md: {
        root: "gap-1.5 text-sm",
        control:
          "[--ui-combobox-height:36px] [--ui-combobox-radius:10px] [--ui-combobox-padding:12px] [--ui-combobox-gap:6px] [--ui-combobox-icon-size:20px]",
      },
      lg: {
        root: "gap-1.5 text-sm",
        control:
          "[--ui-combobox-height:40px] [--ui-combobox-radius:11px] [--ui-combobox-padding:14px] [--ui-combobox-gap:6px] [--ui-combobox-icon-size:20px]",
      },
      xl: {
        root: "gap-2 text-base",
        control:
          "[--ui-combobox-height:44px] [--ui-combobox-radius:12px] [--ui-combobox-padding:14px] [--ui-combobox-gap:8px] [--ui-combobox-icon-size:24px]",
      },
    },
  },
  defaultVariants: {
    size: "md",
  },
});
