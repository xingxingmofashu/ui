import { cpSync, mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const target = resolve(root, "packages/core/dist");

mkdirSync(target, { recursive: true });

for (const name of ["react", "vue"]) {
  cpSync(resolve(root, `packages/${name}/dist`), resolve(target, name), {
    recursive: true,
  });
}
