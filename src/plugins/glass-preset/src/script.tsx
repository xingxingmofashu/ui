import * as React from "react";

import {
  getGlassPresetScript,
  type GlassPreset,
  type GlassPresetScriptOptions,
} from "../../../shared/glass-preset";

type GlassPresetScriptProps = GlassPresetScriptOptions & {
  /** CSP nonce for the inline script. */
  nonce?: string;
};

/**
 * Renders the shared inline script that applies the persisted preset before
 * React hydrates. Render it in `<head>` to avoid a flash of the default
 * material.
 */
function GlassPresetScript({
  storageKey,
  defaultPreset,
  nonce,
}: GlassPresetScriptProps) {
  return (
    <script
      nonce={nonce}
      dangerouslySetInnerHTML={{
        __html: getGlassPresetScript({ storageKey, defaultPreset }),
      }}
    />
  );
}

export { GlassPresetScript, getGlassPresetScript };
export type { GlassPresetScriptOptions, GlassPresetScriptProps, GlassPreset };
