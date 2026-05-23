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
      includePublic: true,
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
        manualChunks: {
          "vendor-react":       ["react", "react-dom"],
          "vendor-motion":      ["framer-motion"],
          "vendor-router":      ["wouter"],
          "vendor-helmet":      ["react-helmet-async"],
          "vendor-icons":       ["lucide-react"],
          "vendor-react-icons": ["react-icons"],
        },
      },
    },
  },
});
