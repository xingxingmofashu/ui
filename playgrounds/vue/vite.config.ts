import { fileURLToPath, URL } from "node:url";

import tailwindcss from "@tailwindcss/vite";
import vue from "@vitejs/plugin-vue";
import { defineConfig } from "vite";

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
        find: /^@xingxingmofashu\/ui$/,
        replacement: fileURLToPath(
          new URL("../../src/index.ts", import.meta.url),
        ),
      },
      {
        find: /^@xingxingmofashu\/ui\/vue$/,
        replacement: fileURLToPath(
          new URL("../../src/vue/index.ts", import.meta.url),
        ),
      },
      {
        find: /^@xingxingmofashu\/ui\/vue\/(accordion|button|dialog)$/,
        replacement: fileURLToPath(
          new URL("../../src/vue/index.ts", import.meta.url),
        ),
      },
    ],
    dedupe: ["vue"],
  },
});
