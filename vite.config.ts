import { resolve } from "node:path";
import { defineConfig } from "vite";

// Multi-page build: each HTML file in the project root is an entry point.
export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, "index.html"),
        saveTheDate2: resolve(__dirname, "save-the-date-2.html"),
      },
    },
  },
});
