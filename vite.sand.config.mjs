import path from "node:path";
import { defineConfig } from "vite";

export default defineConfig({
  publicDir: false,
  build: {
    emptyOutDir: false,
    outDir: path.resolve("frontend/js/generated"),
    lib: {
      entry: path.resolve("frontend/visuals/sand-therapy.js"),
      name: "ShvasaSandTherapy",
      formats: ["iife"],
      fileName: () => "sand-therapy.js"
    },
    rollupOptions: {
      output: {
        assetFileNames: "assets/[name][extname]"
      }
    }
  }
});
