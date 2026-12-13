import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// Vite config: React + Tailwind CSS v4 (Tailwind runs as a Vite plugin, no tailwind.config needed)
export default defineConfig({
  plugins: [react(), tailwindcss()],
});
