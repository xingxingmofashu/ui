import {
  existsSync,
  readdirSync,
  readFileSync,
  renameSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { resolve } from "node:path";

import { defineBuildConfig } from "unbuild";

function flatten(dir: string) {
  const components = resolve(dir, "components");

  if (existsSync(components)) {
    for (const entry of readdirSync(components)) {
      renameSync(resolve(components, entry), resolve(dir, entry));
    }

    rmSync(components, { recursive: true, force: true });
  }

  for (const entry of readdirSync(dir)) {
    if (!/\.(mjs|d\.ts)$/.test(entry)) continue;

    const file = resolve(dir, entry);
    const content = readFileSync(file, "utf8");
    const updated = content.replaceAll("./components/", "./");

    if (updated !== content) {
      writeFileSync(file, updated);
    }
  }
}

export default defineBuildConfig({
  entries: [
    {
      builder: "mkdist",
      input: "packages/react/src",
      outDir: "packages/core/dist/react",
      declaration: true,
      format: "esm",
      ext: "mjs",
      addRelativeDeclarationExtensions: true,
      esbuild: {
        jsx: "automatic",
        jsxImportSource: "react",
      },
    },
    {
      builder: "mkdist",
      input: "packages/vue/src",
      outDir: "packages/core/dist/vue",
      declaration: true,
      format: "esm",
      ext: "mjs",
      addRelativeDeclarationExtensions: true,
    },
    {
      builder: "mkdist",
      input: "packages/core/src",
      outDir: "packages/core/dist",
      declaration: true,
      format: "esm",
      ext: "mjs",
      addRelativeDeclarationExtensions: true,
    },
  ],
  clean: true,
  hooks: {
    "mkdist:done": () => {
      flatten(resolve("packages/core/dist/react"));
      flatten(resolve("packages/core/dist/vue"));
    },
  },
});
