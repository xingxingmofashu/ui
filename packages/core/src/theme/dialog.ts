import { tv } from "tailwind-variants";

export default tv({
  slots: {
    backdrop: "backdrop-blur-[2px]",
    viewport: "",
    popup: "isolate",
    glass: [
      "ui-glass ui-glass-overlay ui-glass-inner ui-glass-highlight",
      "pointer-events-none absolute inset-0 -z-10 overflow-hidden rounded-[inherit]",
    ],
    overlay: "ui-glass-rim",
    title: "",
    description: "",
    shortcut: "",
  },
});
