import { cn } from "cn";
import { h, type VNode } from "vue";

import { type GlassDecorationUI } from "../shared/decoration";

/** Renders the Liquid Glass surface and rim decoration layers. */
function renderGlassLayers(
  glass: string | undefined,
  overlay: string | undefined,
  ui?: GlassDecorationUI,
): VNode {
  return h(
    "span",
    {
      "aria-hidden": "true",
      "data-ui-slot": "glass",
      class: cn(glass, ui?.glass),
    },
    [
      h("span", {
        "aria-hidden": "true",
        "data-ui-slot": "overlay",
        class: cn(overlay, ui?.overlay),
      }),
    ],
  );
}

export { renderGlassLayers };
