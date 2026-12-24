import { describe, expect, it } from "vitest";

import {
  GLASS_PRESETS,
  getGlassPresetScript,
  glassPresets,
  isGlassPreset,
  mergeUI,
} from "../../src/index";

describe("v2 shared root entry", () => {
  it("exports glass preset data and the no-flash script helper", () => {
    expect(glassPresets).toBe(GLASS_PRESETS);
    expect(isGlassPreset("thick")).toBe(true);
    expect(isGlassPreset("unknown")).toBe(false);
    expect(getGlassPresetScript({ defaultPreset: "thick" })).toContain(
      '"thick"',
    );
  });

  it("exports mergeUI for sharing class maps across adapters", () => {
    expect(
      mergeUI<{ glass: unknown; overlay: unknown }>(
        { glass: "a" },
        { glass: "b", overlay: "c" },
      ),
    ).toEqual({
      glass: "a b",
      overlay: "c",
    });
  });
});
