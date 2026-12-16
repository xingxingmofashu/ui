import { access, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outDir = path.join(root, "docs", "out");
const basePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/\/$/, "");
const siteUrl = `https://xingxingmofashu.github.io/ui`;

async function requireFile(relativePath) {
  const file = path.join(outDir, relativePath);

  await access(file).catch(() => {
    throw new Error(`Missing exported docs file: docs/out/${relativePath}`);
  });

  return file;
}

const requiredFiles = [
  "index.html",
  "llms.txt",
  "llms-full.txt",
  "sitemap.xml",
  "robots.txt",
  "api/search",
  "docs/en.html",
  "docs/zh.html",
  "docs/en/components/button.html",
  "docs/zh/components/button.html",
];

for (const file of requiredFiles) {
  await requireFile(file);
}

const llms = await readFile(path.join(outDir, "llms.txt"), "utf8");

if (!llms.includes("## Documentation")) {
  throw new Error("llms.txt is missing the Documentation section.");
}

if (!llms.includes(`${siteUrl}/docs/en/components/button`)) {
  throw new Error("llms.txt is missing the canonical button documentation URL.");
}

const componentLinks = llms
  .split("\n")
  .filter((line) => line.includes(`${siteUrl}/docs/en/components/`));

if (componentLinks.length < 27) {
  throw new Error(
    `llms.txt only lists ${componentLinks.length} component links; expected at least 27.`,
  );
}

const llmsFull = await readFile(path.join(outDir, "llms-full.txt"), "utf8");

for (const expectedUrl of [
  `${siteUrl}/docs/en/get-started/introduction`,
  `${siteUrl}/docs/en/components/button`,
  `${siteUrl}/docs/en/guides/theming`,
]) {
  if (!llmsFull.includes(`URL: ${expectedUrl}`)) {
    throw new Error(`llms-full.txt is missing ${expectedUrl}.`);
  }
}

const searchIndex = JSON.parse(
  await readFile(path.join(outDir, "api", "search"), "utf8"),
);

if (!searchIndex || typeof searchIndex !== "object" || searchIndex.i18n !== true) {
  throw new Error("api/search does not contain the expected i18n search index.");
}

const home = await readFile(path.join(outDir, "index.html"), "utf8");
const expectedDocsPrefix = `${basePath}/docs/`;

if (!home.includes(`href="${expectedDocsPrefix}`)) {
  throw new Error(
    `index.html does not link to "${expectedDocsPrefix}" (basePath: "${basePath}").`,
  );
}

if (basePath && home.includes('href="/docs/')) {
  throw new Error("index.html contains a docs link without the configured basePath.");
}

console.log(
  `Docs artifact check passed${basePath ? ` for basePath ${basePath}` : ""}.`,
);
