import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
import { ViteImageOptimizer } from "vite-plugin-image-optimizer";

export default defineConfig({
  /* Vite 5.4 rejects requests whose Host header it does not recognise, which is
     what makes a tunnelled dev server return 403. Allowing only the Cloudflare
     quick-tunnel domain keeps that protection everywhere else. */
  server: {
    allowedHosts: [".trycloudflare.com"],
  },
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
          /* Deliberately no rule for components/landing/. Grouping them into
             one chunk undid the React.lazy() boundaries in pages/landing.tsx -
             every below-fold section landed in a single file that the entry
             referenced, so Vite emitted a modulepreload for it and the whole
             lot downloaded during initial load. Left alone, Rollup emits one
             chunk per lazy boundary and each section arrives when its Suspense
             boundary actually mounts. */
        },
      },
    },
  },
});
