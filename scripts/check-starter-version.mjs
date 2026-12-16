import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "..",
);
const rootPackage = JSON.parse(
  await readFile(path.join(root, "package.json"), "utf8"),
);
const starterPackage = JSON.parse(
  await readFile(path.join(root, "templates", "starter", "package.json"), "utf8"),
);
const lockfile = await readFile(
  path.join(root, "templates", "starter", "pnpm-lock.yaml"),
  "utf8",
);
const pinnedVersion =
  starterPackage.dependencies?.["@xingxingmofashu/ui"] ?? "missing";
const strict = process.argv.includes("--strict");
const warnings = [];

if (pinnedVersion !== rootPackage.version) {
  warnings.push(
    `starter pins @xingxingmofashu/ui ${pinnedVersion} but the package version is ${rootPackage.version}. Update templates/starter once the release is published.`,
  );
}

const lockImport = lockfile.match(
  /'@xingxingmofashu\/ui':\r?\n\s+specifier:\s*([^\r\n]+)\r?\n\s+version:\s*([^(\r\n]+)/,
);

if (!lockImport) {
  warnings.push(
    "templates/starter/pnpm-lock.yaml is missing the @xingxingmofashu/ui importer entry.",
  );
} else {
  const [, lockSpecifier, lockVersion] = lockImport;

  if (lockSpecifier.trim() !== pinnedVersion) {
    warnings.push(
      `starter lockfile imports @xingxingmofashu/ui ${lockSpecifier.trim()} but package.json pins ${pinnedVersion}. Regenerate templates/starter/pnpm-lock.yaml.`,
    );
  }

  if (lockVersion.trim() !== pinnedVersion) {
    warnings.push(
      `starter lockfile resolves @xingxingmofashu/ui ${lockVersion.trim()} but package.json pins ${pinnedVersion}. Regenerate templates/starter/pnpm-lock.yaml.`,
    );
  }
}

if (warnings.length > 0) {
  for (const warning of warnings) {
    console.log(`::warning::${warning}`);
  }

  if (strict) {
    throw new Error("Starter template is out of sync with the package version.");
  }
} else {
  console.log(
    `Starter matches the package version ${rootPackage.version}.`,
  );
}
