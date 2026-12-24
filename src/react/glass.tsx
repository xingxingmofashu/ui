import { cn } from "cn";

import { type GlassDecorationUI } from "../shared/decoration";

type GlassLayersProps = {
  /** Theme classes for the glass surface. */
  glass?: string;
  /** Theme classes for the glass rim. */
  overlay?: string;
  /** Decoration slot overrides. */
  ui?: GlassDecorationUI;
};

/** Renders the Liquid Glass surface and rim decoration layers. */
function GlassLayers({ glass, overlay, ui }: GlassLayersProps) {
  return (
    <span
      aria-hidden="true"
      data-ui-slot="glass"
      className={cn(glass, ui?.glass)}
    >
      <span
        aria-hidden="true"
        data-ui-slot="overlay"
        className={cn(overlay, ui?.overlay)}
      />
    </span>
  );
}

export { GlassLayers };
export type { GlassLayersProps };
