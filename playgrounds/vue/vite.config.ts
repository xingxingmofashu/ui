import { fileURLToPath, URL } from "node:url";

import tailwindcss from "@tailwindcss/vite";
import vue from "@vitejs/plugin-vue";
import { defineConfig } from "vite";

function packagePath(path: string) {
  return fileURLToPath(new URL(path, import.meta.url));
}

export default defineConfig({
  base: process.env.VITE_BASE_PATH ?? "/",
  plugins: [vue(), tailwindcss()],
  server: {
    fs: {
      allow: [fileURLToPath(new URL("../..", import.meta.url))],
    },
  },
  worker: {
    format: "es",
  },
  resolve: {
    alias: [
      {
        find: /^@xingxingmofashu\/ui\/vue$/,
        replacement: packagePath("../../packages/vue/src/index.ts"),
      },
      {
        find: /^@xingxingmofashu\/ui\/vue\/(accordion|alert-dialog|button|checkbox|dialog|field|input|popover|radio|switch|textarea|tooltip)$/,
        replacement: packagePath("../../packages/vue/src/index.ts"),
      },
      {
        find: /^@xingxingmofashu\/ui$/,
        replacement: packagePath("../../packages/core/src/index.ts"),
      },
      {
        find: /^@xingxingmofashu\/ui\/theme\/accordion$/,
        replacement: packagePath("../../packages/core/src/theme/accordion.ts"),
      },
      {
        find: /^@xingxingmofashu\/ui\/theme\/alert-dialog$/,
        replacement: packagePath("../../packages/core/src/theme/alert-dialog.ts"),
      },
      {
        find: /^@xingxingmofashu\/ui\/theme\/button$/,
        replacement: packagePath("../../packages/core/src/theme/button.ts"),
      },
      {
        find: /^@xingxingmofashu\/ui\/theme\/checkbox$/,
        replacement: packagePath("../../packages/core/src/theme/checkbox.ts"),
      },
      {
        find: /^@xingxingmofashu\/ui\/theme\/dialog$/,
        replacement: packagePath("../../packages/core/src/theme/dialog.ts"),
      },
      {
        find: /^@xingxingmofashu\/ui\/theme\/field$/,
        replacement: packagePath("../../packages/core/src/theme/field.ts"),
      },
      {
        find: /^@xingxingmofashu\/ui\/theme\/input$/,
        replacement: packagePath("../../packages/core/src/theme/input.ts"),
      },
      {
        find: /^@xingxingmofashu\/ui\/theme\/popover$/,
        replacement: packagePath("../../packages/core/src/theme/popover.ts"),
      },
      {
        find: /^@xingxingmofashu\/ui\/theme\/radio$/,
        replacement: packagePath("../../packages/core/src/theme/radio.ts"),
      },
      {
        find: /^@xingxingmofashu\/ui\/theme\/switch$/,
        replacement: packagePath("../../packages/core/src/theme/switch.ts"),
      },
      {
        find: /^@xingxingmofashu\/ui\/theme\/textarea$/,
        replacement: packagePath("../../packages/core/src/theme/textarea.ts"),
      },
      {
        find: /^@xingxingmofashu\/ui\/theme\/tooltip$/,
        replacement: packagePath("../../packages/core/src/theme/tooltip.ts"),
      },
      {
        find: /^@xingxingmofashu\/ui\/utils\/tv$/,
        replacement: packagePath("../../packages/core/src/utils/tv.ts"),
      },
    ],
    dedupe: ["vue"],
  },
});
