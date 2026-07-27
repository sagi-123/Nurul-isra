import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
    hmr: {
      overlay: false,
    },
  },
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
      "@kids": path.resolve(__dirname, "./src/kids-playland"),
      "@tanstack/react-router": path.resolve(__dirname, "./src/kids-playland/router-mock.tsx"),
      "@tanstack/react-start": path.resolve(__dirname, "./src/kids-playland/router-mock.tsx"),
    },
  },
}));
