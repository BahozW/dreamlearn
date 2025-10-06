import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { viteSingleFile } from "vite-plugin-singlefile";

export default defineConfig({
  base: "./",
  plugins: [react(), viteSingleFile()],
  build: {
    modulePreload: false, // ingen <link rel="modulepreload">
    cssCodeSplit: false, // én CSS, inlines
    assetsInlineLimit: 100000000, // inliner assets
    // ingen code-splitting -> alt bundlet i én chunk og inlined i HTML
  },
});
