/** Shared glass material presets exposed by `data-glass`. */
const GLASS_PRESETS = ["thin", "soft", "regular", "thick"] as const;

type GlassPreset = (typeof GLASS_PRESETS)[number];

const glassPresets = GLASS_PRESETS;

const DEFAULT_GLASS_PRESET: GlassPreset = "thin";

function isGlassPreset(value: unknown): value is GlassPreset {
  return (
    typeof value === "string" &&
    (GLASS_PRESETS as readonly string[]).includes(value)
  );
}

type GlassPresetScriptOptions = {
  /** `localStorage` key read before hydration. */
  storageKey?: string;
  /** Preset used when storage and the existing attribute are both empty. */
  defaultPreset?: GlassPreset;
};

/** A JSON literal that cannot terminate the surrounding script element. */
function toScriptLiteral(value: unknown) {
  return JSON.stringify(value ?? null)
    .replace(/</g, "\\u003c")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
}

/**
 * Returns the inline script that applies the persisted preset before
 * hydration. Render it in `<head>` to avoid a flash of the default material.
 */
function getGlassPresetScript({
  storageKey,
  defaultPreset = "thin",
}: GlassPresetScriptOptions = {}) {
  const key = storageKey === undefined ? "null" : toScriptLiteral(storageKey);
  const presets = JSON.stringify(GLASS_PRESETS);
  const fallback = toScriptLiteral(defaultPreset);

  return `(()=>{const presets=${presets},root=document.documentElement;let stored=null;try{const key=${key};stored=key===null?null:localStorage.getItem(key)}catch{}const current=root.dataset.glass,preset=presets.includes(stored)?stored:presets.includes(current)?current:${fallback};root.dataset.glass=preset})()`;
}

export {
  DEFAULT_GLASS_PRESET,
  GLASS_PRESETS,
  getGlassPresetScript,
  glassPresets,
  isGlassPreset,
};
export type { GlassPreset, GlassPresetScriptOptions };
