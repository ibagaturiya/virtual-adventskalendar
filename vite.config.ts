import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// Relative asset paths, so the build works under /virtual-adventskalendar/ on GitHub Pages.
export default defineConfig({ base: "./", plugins: [react()] });
