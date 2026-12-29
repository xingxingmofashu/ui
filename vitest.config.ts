import { fileURLToPath, URL } from "node:url";

import { defineConfig } from "vitest/config";

function packagePath(path: string) {
  return fileURLToPath(new URL(path, import.meta.url));
}

export default defineConfig({
  resolve: {
    alias: [
      {
        find: /^@xingxingmofashu\/ui$/,
        replacement: packagePath("./packages/core/src/index.ts"),
      },
      {
        find: /^@xingxingmofashu\/ui\/theme\/accordion$/,
        replacement: packagePath("./packages/core/src/theme/accordion.ts"),
      },
      {
        find: /^@xingxingmofashu\/ui\/theme\/alert-dialog$/,
        replacement: packagePath("./packages/core/src/theme/alert-dialog.ts"),
      },
      {
        find: /^@xingxingmofashu\/ui\/theme\/button$/,
        replacement: packagePath("./packages/core/src/theme/button.ts"),
      },
      {
        find: /^@xingxingmofashu\/ui\/theme\/checkbox$/,
        replacement: packagePath("./packages/core/src/theme/checkbox.ts"),
      },
      {
        find: /^@xingxingmofashu\/ui\/theme\/dialog$/,
        replacement: packagePath("./packages/core/src/theme/dialog.ts"),
      },
      {
        find: /^@xingxingmofashu\/ui\/theme\/field$/,
        replacement: packagePath("./packages/core/src/theme/field.ts"),
      },
      {
        find: /^@xingxingmofashu\/ui\/theme\/input$/,
        replacement: packagePath("./packages/core/src/theme/input.ts"),
      },
      {
        find: /^@xingxingmofashu\/ui\/theme\/popover$/,
        replacement: packagePath("./packages/core/src/theme/popover.ts"),
      },
      {
        find: /^@xingxingmofashu\/ui\/theme\/radio$/,
        replacement: packagePath("./packages/core/src/theme/radio.ts"),
      },
      {
        find: /^@xingxingmofashu\/ui\/theme\/switch$/,
        replacement: packagePath("./packages/core/src/theme/switch.ts"),
      },
      {
        find: /^@xingxingmofashu\/ui\/theme\/textarea$/,
        replacement: packagePath("./packages/core/src/theme/textarea.ts"),
      },
      {
        find: /^@xingxingmofashu\/ui\/theme\/tooltip$/,
        replacement: packagePath("./packages/core/src/theme/tooltip.ts"),
      },
      {
        find: /^@xingxingmofashu\/ui\/utils\/tv$/,
        replacement: packagePath("./packages/core/src/utils/tv.ts"),
      },
      {
        find: /^@xingxingmofashu\/ui\/react$/,
        replacement: packagePath("./packages/react/src/index.ts"),
      },
      {
        find: /^@xingxingmofashu\/ui\/react\/(accordion|alert-dialog|button|checkbox|dialog|field|input|popover|radio|switch|textarea|tooltip)$/,
        replacement: packagePath("./packages/react/src/index.ts"),
      },
      {
        find: /^@xingxingmofashu\/ui\/vue$/,
        replacement: packagePath("./packages/vue/src/index.ts"),
      },
      {
        find: /^@xingxingmofashu\/ui\/vue\/(accordion|alert-dialog|button|checkbox|dialog|field|input|popover|radio|switch|textarea|tooltip)$/,
        replacement: packagePath("./packages/vue/src/index.ts"),
      },
    ],
  },
  test: {
    environment: "jsdom",
    include: ["test/**/*.test.ts", "test/**/*.test.tsx"],
    setupFiles: ["./test/setup.ts"],
    pool: "vmThreads",
    coverage: {
      provider: "v8",
      reporter: ["text", "html"],
      include: ["packages/*/src/**/*.{ts,tsx}"],
      thresholds: {
        statements: 95,
        branches: 70,
        functions: 95,
        lines: 95,
      },
    },
  },
});
