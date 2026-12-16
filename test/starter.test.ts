import { readFileSync } from "node:fs";
import path from "node:path";

import { afterEach, describe, expect, it } from "vitest";

import { getGlassPresetScript } from "../src/plugins/glass-preset";

const starterHtml = readFileSync(
  path.resolve("templates/starter/index.html"),
  "utf8",
);
const inlineGlassScript = [...starterHtml.matchAll(/<script>([\s\S]*?)<\/script>/g)]
  .map((match) => match[1])
  .find((script) => script.includes("const presets"));

if (!inlineGlassScript) {
  throw new Error("Starter index.html is missing the inline glass preset script.");
}

const libraryScript = getGlassPresetScript({ storageKey: "lumen-glass" });

function runScript(script: string, stored: string | null, current: string | null) {
  window.localStorage.clear();

  if (stored !== null) {
    window.localStorage.setItem("lumen-glass", stored);
  }

  if (current === null) {
    delete document.documentElement.dataset.glass;
  } else {
    document.documentElement.dataset.glass = current;
  }

  // Test-only: evaluate the inline and generated bootstrap scripts.
  // oxlint-disable-next-line no-eval
  window.eval(script);

  return document.documentElement.dataset.glass;
}

afterEach(() => {
  window.localStorage.clear();
  document.documentElement.removeAttribute("data-glass");
});

describe("starter inline glass preset script", () => {
  it.each([
    [null, null, "thin"],
    ["thick", null, "thick"],
    ["soft", "regular", "soft"],
    ["bogus", "regular", "regular"],
    ["bogus", "bogus", "thin"],
  ])(
    "matches the plugin for stored=%s current=%s",
    (stored, current, expected) => {
      const starter = runScript(inlineGlassScript, stored, current);
      const library = runScript(libraryScript, stored, current);

      expect(starter).toBe(expected);
      expect(library).toBe(expected);
    },
  );
});
