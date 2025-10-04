import path from "path";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      "/api": {
        // target: "https://hashtek-dashboard.vercel.app",
        // target: "http://localhost:8080",
        target: "http://43.205.114.88:443",
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, ""),
      },
    },
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'), // Alias '@' to './src'
    },
  },
  build: {
    outDir: "dist",

  },
});
