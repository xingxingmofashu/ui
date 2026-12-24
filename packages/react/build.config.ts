import {
  cpSync,
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  renameSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { resolve } from "node:path";

import { defineBuildConfig } from "unbuild";



export default defineBuildConfig({
  entries: [
    {
      builder: "mkdist",
      input: "src",
      outDir: "dist",
      declaration: true,
      format: "esm",
      ext: "mjs",
      addRelativeDeclarationExtensions: true,
      esbuild: {
        jsx: "automatic",
        jsxImportSource: "react",
      },
    },
  ],
  clean: true,
  hooks: {
    "mkdist:done": () => {
      const dist = resolve(process.cwd(), "dist");
      const components = resolve(dist, "components");

      if (existsSync(components)) {
        for (const entry of readdirSync(components)) {
          renameSync(resolve(components, entry), resolve(dist, entry));
        }

        rmSync(components, { recursive: true, force: true });
      }

      for (const entry of readdirSync(dist)) {
        if (!/\.(mjs|d\.ts)$/.test(entry)) continue;

        const file = resolve(dist, entry);
        const content = readFileSync(file, "utf8");
        const updated = content.replaceAll("./components/", "./");

        if (updated !== content) {
          writeFileSync(file, updated);
        }
      }

      const target = resolve(process.cwd(), "../core/dist/react");
      mkdirSync(target, { recursive: true });
      cpSync(dist, target, { recursive: true })
    },
  },
});
