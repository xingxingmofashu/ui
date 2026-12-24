import { readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const rootPackage = JSON.parse(
  readFileSync(resolve(root, "package.json"), "utf8"),
);
const version = rootPackage.version;

for (const name of ["core", "react", "vue"]) {
  const file = resolve(root, "packages", name, "package.json");
  const pkg = JSON.parse(readFileSync(file, "utf8"));

  pkg.version = version;
  writeFileSync(file, `${JSON.stringify(pkg, null, 2)}\n`);
}
