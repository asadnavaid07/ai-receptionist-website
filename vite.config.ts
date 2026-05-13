import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
import { sitemapPlugin } from "./vite-plugin-sitemap";

export default defineConfig({
  base: "/",

  plugins: [react(), sitemapPlugin()],

  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },

  build: {
    outDir: "dist",
    emptyOutDir: true,

    rollupOptions: {
      output: {
        manualChunks: {
          "vendor-react": ["react", "react-dom"],
          "vendor-motion": ["framer-motion"],
          "vendor-ui": [
            "@radix-ui/react-accordion",
            "@radix-ui/react-tabs",
            "@radix-ui/react-select",
            "@radix-ui/react-toast",
            "@radix-ui/react-scroll-area",
          ],
          "vendor-icons": ["lucide-react", "react-icons"],
          "vendor-router": ["wouter"],
        },
      },
    },
  },
});