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
      treeshake: { preset: "recommended", moduleSideEffects: false },
      output: {
        manualChunks: (id) => {
          // Core vendor bundles - loaded immediately
          if (id.includes("node_modules/react/")) return "vendor-react";
          if (id.includes("node_modules/react-dom/")) return "vendor-react";
          
          // Defer heavy animation library
          if (id.includes("node_modules/framer-motion")) {
            return "vendor-motion-defer";
          }
          
          // Defer router
          if (id.includes("node_modules/wouter")) {
            return "vendor-router-defer";
          }
          
          // Defer meta/helmet utilities
          if (id.includes("node_modules/react-helmet-async")) {
            return "vendor-helmet-defer";
          }
          
          // Icons - split large icon libraries
          if (id.includes("node_modules/lucide-react")) {
            return "vendor-icons";
          }
          if (id.includes("node_modules/react-icons")) {
            return "vendor-react-icons-defer";
          }
          
          // Radix UI - often deferred
          if (id.includes("node_modules/@radix-ui")) {
            return "vendor-radix-defer";
          }
          
          // Split landing page components - load after hero
          if (id.includes("components/landing/")) {
            return "landing-components";
          }
        },
      },
    },
  },
});
