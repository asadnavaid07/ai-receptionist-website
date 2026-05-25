import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
import { ViteImageOptimizer } from "vite-plugin-image-optimizer";

export default defineConfig({
  plugins: [
    react({ babel: { compact: false } }),
    ViteImageOptimizer({
      png: { quality: 70 },
      jpeg: { quality: 70 },
      jpg: { quality: 70 },
      webp: { lossless: false, quality: 65 },
      avif: { lossless: false, quality: 55 },
      cache: false,
      includePublic: false,
    }),
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    target: "esnext",
    chunkSizeWarningLimit: 1500,
    cssCodeSplit: true,
    minify: "esbuild",
    reportCompressedSize: false,
    modulePreload: { polyfill: false },
    rollupOptions: {
      treeshake: { preset: "recommended" },
      output: {
        manualChunks: (id) => {
          // Vendor bundles
          if (id.includes("node_modules/react")) {
            return "vendor-react";
          }
          if (id.includes("node_modules/framer-motion")) {
            return "vendor-motion";
          }
          if (id.includes("node_modules/wouter")) {
            return "vendor-router";
          }
          if (id.includes("node_modules/react-helmet-async")) {
            return "vendor-helmet";
          }
          if (id.includes("node_modules/lucide-react")) {
            return "vendor-icons";
          }
          if (id.includes("node_modules/react-icons")) {
            return "vendor-react-icons";
          }
          if (id.includes("node_modules/@radix-ui")) {
            return "vendor-radix";
          }
          // Heavy widgets — deferred until user interaction
          if (id.includes("vibe-builder-widget-demo")) {
            return "chunk-vibe-builder";
          }
          if (id.includes("demo-signup-modal")) {
            return "chunk-demo-modal";
          }
          // Landing sections are intentionally NOT merged into one chunk — each section
          // is its own small file so only what's needed is fetched at a time.
        },
      },
    },
  },
});
