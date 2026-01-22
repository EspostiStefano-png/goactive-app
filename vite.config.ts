import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // Questo sblocca l'errore "Blocked request" su CodeSandbox
    allowedHosts: true,
  },
});
