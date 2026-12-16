import { access, readdir, readFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const componentDocsRoot = path.join(root, "docs", "content", "docs");
const skillRoot = path.join(root, "skills", "xingxingmofashu-ui", "references", "components");
const exampleRoot = path.join(root, "docs", "components", "examples");

function kebabCase(value) {
  return value.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);
}

async function readRequired(file) {
  try {
    return await readFile(file, "utf8");
  } catch {
    throw new Error(`Missing required file: ${path.relative(root, file)}`);
  }
}

function readMetaComponents(metaPath) {
  return readFile(metaPath, "utf8")
    .then((source) => {
      const meta = JSON.parse(source);
      return (meta.pages ?? []).filter(
        (page) => page !== "index" && !page.startsWith("---"),
      );
    })
    .catch(() => {
      throw new Error(`Unable to read meta.json: ${path.relative(root, metaPath)}`);
    });
}

function parseUiKeys(markdown) {
  const line = markdown
    .split("\n")
    .find((entry) => entry.includes("| `ui` |"));

  if (!line) {
    return [];
  }

  return [...line.matchAll(/([A-Za-z0-9]+)\?: ClassValue/g)]
    .map((match) => match[1])
    .filter(Boolean)
    .sort();
}

function parseDataSlotKeys(markdown) {
  const line = markdown
    .split("\n")
    .find((entry) => entry.includes("| `data-slot` |"));

  if (!line) {
    return [];
  }

  const description = line.split("|")[2] ?? "";

  return [...description.matchAll(/`([^`]+)`/g)]
    .map((match) => match[1])
    .filter((token) => !token.includes(" "))
    .sort();
}

function compareSets(label, expected, actual) {
  const missing = expected.filter((value) => !actual.includes(value));
  const extra = actual.filter((value) => !expected.includes(value));

  if (missing.length > 0 || extra.length > 0) {
    throw new Error(
      `${label} is out of sync with the component theme. Missing: [${missing.join(
        ", ",
      )}], extra: [${extra.join(", ")}]`,
    );
  }
}

const components = (await readdir(path.join(root, "src", "components")))
  .filter((file) => file.endsWith(".tsx"))
  .map((file) => file.replace(/\.tsx$/, ""))
  .sort();

if (components.length === 0) {
  throw new Error("No components were found in src/components.");
}

const indexSource = await readRequired(path.join(root, "src", "index.ts"));
const enMeta = await readMetaComponents(path.join(componentDocsRoot, "en", "components", "meta.json"));
const zhMeta = await readMetaComponents(path.join(componentDocsRoot, "zh", "components", "meta.json"));

for (const [locale, meta] of [
  ["en", enMeta],
  ["zh", zhMeta],
]) {
  compareSets(`docs/content/docs/${locale}/components/meta.json`, components, [...meta].sort());
}

const sectionChecks = {
  en: [
    /^## API reference$/m,
    /^## Accessibility$/m,
    /^## Theming$/m,
    /^## Related components$/m,
  ],
  zh: [
    /^## API 参考$/m,
    /^## 无障碍$/m,
    /^## 主题$/m,
    /^## 相关组件$/m,
  ],
};

for (const name of components) {
  if (!indexSource.includes(`./components/${name}`)) {
    throw new Error(`${name} is not exported from src/index.ts.`);
  }

  await access(path.join(exampleRoot, name, "basic.tsx")).catch(() => {
    throw new Error(`Missing basic example: docs/components/examples/${name}/basic.tsx`);
  });

  const skillMarkdown = await readRequired(path.join(skillRoot, `${name}.md`));
  const themePath = path.join(root, "dist", "theme", `${name}.mjs`);

  await access(themePath).catch(() => {
    throw new Error(`Missing built theme ${themePath}. Run pnpm build first.`);
  });

  const themeModule = await import(pathToFileURL(themePath).href);
  const styles = themeModule.default();
  const slots = Object.keys(styles)
    .filter((slot) => !(slot === "base" && !styles.base()))
    .sort();
  const dataSlots = slots.map(kebabCase).sort();

  const documents = {
    en: await readRequired(path.join(componentDocsRoot, "en", "components", `${name}.mdx`)),
    zh: await readRequired(path.join(componentDocsRoot, "zh", "components", `${name}.mdx`)),
    skill: skillMarkdown,
  };

  for (const [locale, markdown] of Object.entries(documents)) {
    if (locale !== "skill") {
      for (const pattern of sectionChecks[locale]) {
        if (!pattern.test(markdown)) {
          throw new Error(`${name}.mdx (${locale}) is missing required section ${pattern}.`);
        }
      }
    }

    compareSets(
      `${locale} ${name} ui slots`,
      slots,
      parseUiKeys(markdown),
    );
    compareSets(
      `${locale} ${name} data-slot list`,
      dataSlots,
      parseDataSlotKeys(markdown),
    );
  }
}

const exampleFiles = new Set();

for (const entry of await readdir(exampleRoot, { withFileTypes: true })) {
  if (!entry.isDirectory()) {
    continue;
  }

  for (const file of await readdir(path.join(exampleRoot, entry.name))) {
    if (file.endsWith(".tsx")) {
      exampleFiles.add(`${entry.name}/${file.replace(/\.tsx$/, "")}`);
    }
  }
}

async function readMdxFiles(directory) {
  const files = [];

  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const entryPath = path.join(directory, entry.name);

    if (entry.isDirectory()) {
      files.push(...(await readMdxFiles(entryPath)));
    } else if (entry.name.endsWith(".mdx")) {
      files.push(entryPath);
    }
  }

  return files;
}

for (const locale of ["en", "zh"]) {
  const mdxRoot = path.join(componentDocsRoot, locale);
  const files = await readMdxFiles(mdxRoot);

  for (const file of files) {
    const markdown = await readFile(file, "utf8");

    for (const match of markdown.matchAll(/<Example\s+name="([^"]+)"/g)) {
      const name = match[1];

      if (!exampleFiles.has(name)) {
        throw new Error(
          `${path.relative(root, file)} references missing example "${name}".`,
        );
      }
    }
  }
}

console.log(
  `Docs parity check passed for ${components.length} components and ${exampleFiles.size} examples.`,
);
