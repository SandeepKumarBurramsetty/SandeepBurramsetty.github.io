import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  // Relative URLs work both at sandeepburramsetty.com and on the GitHub project URL.
  base: "./",
  plugins: [react(), tailwindcss()],
});
