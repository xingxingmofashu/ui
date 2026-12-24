import { fileURLToPath, URL } from "node:url";

import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

function packagePath(path: string) {
  return fileURLToPath(new URL(path, import.meta.url));
}

export default defineConfig({
  base: process.env.VITE_BASE_PATH ?? "/",
  plugins: [react(), tailwindcss()],
  server: {
    fs: {
      allow: [fileURLToPath(new URL("../..", import.meta.url))],
    },
  },
  worker: {
    format: "es",
  },
  build: {
    // Monaco and its TypeScript worker are intentionally large and lazy-loaded.
    chunkSizeWarningLimit: 8000,
  },
  resolve: {
    alias: [
      {
        find: /^@xingxingmofashu\/ui-react$/,
        replacement: packagePath("../../packages/react/src/index.ts"),
      },
      {
        find: /^@xingxingmofashu\/ui-react\/(accordion|button|dialog)$/,
        replacement: packagePath("../../packages/react/src/index.ts"),
      },
      {
        find: /^@xingxingmofashu\/ui$/,
        replacement: packagePath("../../packages/ui/src/index.ts"),
      },
      {
        find: /^@xingxingmofashu\/ui\/theme\/accordion$/,
        replacement: packagePath("../../packages/ui/src/theme/accordion.ts"),
      },
      {
        find: /^@xingxingmofashu\/ui\/theme\/button$/,
        replacement: packagePath("../../packages/ui/src/theme/button.ts"),
      },
      {
        find: /^@xingxingmofashu\/ui\/theme\/dialog$/,
        replacement: packagePath("../../packages/ui/src/theme/dialog.ts"),
      },
      {
        find: /^@xingxingmofashu\/ui\/shared\/tv$/,
        replacement: packagePath("../../packages/ui/src/shared/tv.ts"),
      },
    ],
    dedupe: ["react", "react-dom"],
  },
});
