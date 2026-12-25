import { tv } from "tailwind-variants";

export default tv({
  slots: {
    root: [
      "group/field flex min-w-0 flex-col gap-2 text-ui-ink",
      "[&_*]:box-border",
    ],
    label: [
      "w-fit max-w-full select-none text-sm font-medium leading-none text-ui-ink",
      "data-disabled:opacity-60",
      "data-invalid:text-ui-danger",
      "data-required:after:ml-0.5 data-required:after:text-ui-danger data-required:after:content-['*']",
    ],
    description: [
      "m-0 text-sm leading-relaxed text-ui-ink/65",
      "data-disabled:opacity-60",
    ],
    error: [
      "m-0 text-sm leading-relaxed text-ui-danger",
      "data-disabled:opacity-60",
    ],
    controlRoot: [
      "relative block w-full min-w-0 rounded-[var(--ui-field-control-radius)] text-ui-ink",
      "has-[:disabled]:opacity-60",
      "has-[>[data-invalid]]:[--ui-glass-border:color-mix(in_srgb,var(--ui-danger)_60%,transparent)]",
      "[--ui-field-control-height:36px] [--ui-field-control-radius:10px] [--ui-field-control-padding:12px] [--ui-field-control-font-size:0.875rem]",
      "[--ui-glass-tone:brightness(1)] [--ui-glass-contrast:1.1]",
      "[--ui-glass-border:color-mix(in_srgb,var(--ui-ink)_18%,transparent)]",
      "[--ui-glass-surface:color-mix(in_srgb,var(--ui-ink)_3%,transparent)]",
      "[--ui-glass-rim:color-mix(in_srgb,var(--ui-ink)_10%,transparent)]",
      "[--ui-glass-rim-inset:4px] [--ui-glass-rim-blur:2px]",
      "[--ui-shadow-glass:inset_0_1px_0_rgb(255_255_255/0.45),inset_0_0_0_1px_rgb(255_255_255/0.18),0_1px_2px_rgb(0_0_0/0.08)]",
    ],
    controlGlass: [
      "ui-glass ui-glass-highlight pointer-events-none absolute inset-0 z-0 overflow-hidden rounded-[inherit]",
    ],
    controlOverlay: "ui-glass-rim",
    control: [
      "relative z-[1] block h-[var(--ui-field-control-height)] w-full min-w-0 appearance-none rounded-[var(--ui-field-control-radius)] border-0 bg-transparent px-[var(--ui-field-control-padding)] py-0",
      "text-[length:var(--ui-field-control-font-size)] text-ui-ink",
      "placeholder:text-ui-ink/65",
      "outline-none transition-[border-color,background-color,box-shadow] duration-200 ease-out",
      "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ui-glass-focus",
      "data-disabled:cursor-not-allowed data-readonly:cursor-default",
      "[&::-webkit-search-cancel-button]:appearance-none",
    ],
    set: [
      "m-0 flex min-w-0 flex-col gap-3 border-0 p-0 text-ui-ink",
      "[&>*]:min-w-0",
    ],
    legend: [
      "mb-1 w-fit p-0 text-base font-semibold tracking-tight text-ui-ink",
      "[filter:var(--ui-drop-shadow-label)]",
      "data-disabled:opacity-60",
    ],
    group: "flex min-w-0 flex-col gap-4",
  },
});
