import path from "node:path";
import { defineConfig } from "vite";

export default defineConfig({
  publicDir: false,
  build: {
    emptyOutDir: false,
    outDir: path.resolve("frontend/js/generated"),
    lib: {
      entry: path.resolve("frontend/visuals/shvasa-visuals.js"),
      name: "ShvasaVisuals",
      formats: ["iife"],
      fileName: () => "shvasa-visuals.js"
    },
    rollupOptions: {
      output: {
        assetFileNames: "assets/[name][extname]"
      }
    }
  }
});
