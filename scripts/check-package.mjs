import { spawnSync } from "node:child_process";
import {
  mkdir,
  mkdtemp,
  readdir,
  readFile,
  rm,
  writeFile,
} from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { compile } from "@tailwindcss/node";

const root = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "..",
);
const cacheRoot = path.join(root, "node_modules", ".cache");

function run(command, args, options = {}) {
  const result = spawnSync(command, args, {
    cwd: options.cwd ?? root,
    encoding: "utf8",
    shell: options.shell ?? false,
  });

  if (result.status !== 0) {
    throw new Error(
      [
        `Command failed: ${command} ${args.join(" ")}`,
        result.stdout,
        result.stderr,
      ]
        .filter(Boolean)
        .join("\n"),
    );
  }

  return result.stdout;
}

function runPnpm(args) {
  const execPath = process.env.npm_execpath;

  if (execPath && /\.(?:c|m)?js$/.test(execPath)) {
    return run(process.execPath, [execPath, ...args]);
  }

  if (process.platform === "win32") {
    const quoted = args.map((arg) => `"${arg}"`).join(" ");

    return run(`pnpm ${quoted}`, [], { shell: true });
  }

  return run("pnpm", args);
}

async function main() {
  await mkdir(cacheRoot, { recursive: true });
  const workDir = await mkdtemp(path.join(cacheRoot, "package-check-"));

  try {
    const packDir = path.join(workDir, "pack");
    const consumerDir = path.join(workDir, "consumer");
    const packageDir = path.join(
      consumerDir,
      "node_modules",
      "@xingxingmofashu",
      "ui",
    );

    await mkdir(packDir, { recursive: true });
    await mkdir(packageDir, { recursive: true });

    runPnpm(["pack", "--pack-destination", packDir]);

    const tarball = (await readdir(packDir)).find((name) =>
      name.endsWith(".tgz"),
    );

    if (!tarball) {
      throw new Error("pnpm pack did not produce a tarball.");
    }

    run("tar", [
      "-xzf",
      path.join(packDir, tarball),
      "-C",
      packageDir,
      "--strip-components=1",
    ]);

    const buttonSource = await readFile(
      path.join(packageDir, "dist", "components", "button.mjs"),
      "utf8",
    );
    const cardSource = await readFile(
      path.join(packageDir, "dist", "components", "card.mjs"),
      "utf8",
    );

    if (!/^["']use client["'];/.test(buttonSource)) {
      throw new Error('dist/components/button.mjs is missing "use client".');
    }

    if (/^["']use client["'];/.test(cardSource)) {
      throw new Error('dist/components/card.mjs must stay server-safe.');
    }

    await writeFile(
      path.join(consumerDir, "package.json"),
      `${JSON.stringify({ private: true, type: "module" }, null, 2)}\n`,
    );
    await writeFile(
      path.join(consumerDir, "entry.ts"),
      [
        'import { Card, Select } from "@xingxingmofashu/ui";',
        'import { Button as DeepButton } from "@xingxingmofashu/ui/components/button";',
        'import buttonTheme from "@xingxingmofashu/ui/theme/button";',
        'import { useToast } from "@xingxingmofashu/ui/composables/use-toast";',
        'import { GlassPresetProvider } from "@xingxingmofashu/ui/plugins/glass-preset";',
        "",
        "export { Card, DeepButton, GlassPresetProvider, Select, buttonTheme, useToast };",
        "",
      ].join("\n"),
    );

    const tsconfigBase = {
      compilerOptions: {
        target: "ES2022",
        lib: ["DOM", "DOM.Iterable", "ESNext"],
        jsx: "react-jsx",
        strict: true,
        skipLibCheck: false,
        noEmit: true,
      },
      include: ["entry.ts"],
    };

    const configs = [
      ["tsconfig.bundler.json", "esnext", "bundler"],
      ["tsconfig.node.json", "nodenext", "nodenext"],
    ];
    const tsc = path.join(root, "node_modules", "typescript", "bin", "tsc");

    for (const [filename, moduleKind, resolution] of configs) {
      const configPath = path.join(consumerDir, filename);

      await writeFile(
        configPath,
        `${JSON.stringify(
          {
            ...tsconfigBase,
            compilerOptions: {
              ...tsconfigBase.compilerOptions,
              module: moduleKind,
              moduleResolution: resolution,
            },
          },
          null,
          2,
        )}\n`,
      );
      run(process.execPath, [tsc, "-p", configPath], { cwd: consumerDir });
    }

    await writeFile(
      path.join(consumerDir, "runtime.mjs"),
      [
        'import { Button, Card } from "@xingxingmofashu/ui";',
        'import { GlassPresetScript } from "@xingxingmofashu/ui/plugins/glass-preset";',
        "",
        "if (",
        "  typeof Button !== \"function\" ||",
        "  typeof Card !== \"function\" ||",
        "  typeof GlassPresetScript !== \"function\"",
        ") {",
        '  throw new Error("Packed entry points did not resolve at runtime.");',
        "}",
        "",
      ].join("\n"),
    );
    run(process.execPath, ["runtime.mjs"], { cwd: consumerDir });

    const css = [
      '@import "tailwindcss";',
      '@import "@xingxingmofashu/ui";',
      '@import "@xingxingmofashu/ui/plugins/glass-preset/index.css";',
      "",
    ].join("\n");
    const compiled = await compile(css, {
      base: consumerDir,
      onDependency: () => {},
    });
    const distDir = path.join(packageDir, "dist");
    const scansDist = compiled.sources.some(
      (source) =>
        path.resolve(source.base) === distDir &&
        source.pattern.includes(".mjs") &&
        !source.negated,
    );

    if (!scansDist) {
      throw new Error(
        `The package @source did not resolve to dist: ${JSON.stringify(
          compiled.sources,
        )}`,
      );
    }

    const output = compiled.build([
      "h-[var(--ui-select-height)]",
      "text-ui-ink",
      "group-data-[checked]:opacity-100",
      "ui-glass",
    ]);

    for (const expected of [
      "ui-glass",
      "--ui-select-height",
      "text-ui-ink",
      "data-glass",
      "prefers-reduced-transparency:reduce",
      "@supports not",
    ]) {
      if (!output.includes(expected)) {
        throw new Error(
          `Compiled package CSS is missing "${expected}".`,
        );
      }
    }

    console.log(
      "Package check passed: tarball, bundler and nodenext types, runtime ESM, and Tailwind CSS.",
    );
  } finally {
    await rm(workDir, { recursive: true, force: true });
  }
}

await main();
