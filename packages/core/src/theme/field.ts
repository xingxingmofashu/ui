import { tv } from "tailwind-variants";

export default tv({
  slots: {
    root: "",
    label: "",
    description: "",
    error: "",
    control: [
      "h-[calc(var(--ui-spacing)*8)] w-full min-w-0 rounded-[var(--ui-radius)] border border-[color-mix(in_srgb,var(--ui-ink)_18%,transparent)] bg-[color-mix(in_srgb,var(--ui-ink)_3%,transparent)] px-[calc(var(--ui-spacing)*3)] text-[length:var(--ui-font-size)] text-ui-ink",
      "[box-shadow:inset_0_1px_0_rgb(255_255_255/0.45),inset_0_0_0_1px_rgb(255_255_255/0.18),0_1px_2px_rgb(0_0_0/0.08)]",
      "backdrop-blur-[4px] backdrop-saturate-150 [filter:brightness(1)_contrast(1.1)]",
      "placeholder:text-ui-ink/65",
      "focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[color-mix(in_oklab,var(--ui-ink)_22%,transparent)]",
      "aria-invalid:border-[var(--ui-danger)]",
      "disabled:cursor-not-allowed disabled:opacity-50",
    ],
    set: "",
    legend: "",
    group: "",
  },
});
