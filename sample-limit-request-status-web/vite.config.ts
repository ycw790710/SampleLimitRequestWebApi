import react from "@vitejs/plugin-react";
import basicSsl from "@vitejs/plugin-basic-ssl";
import { loadEnv } from "vite";
import { defineConfig } from "vitest/config";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");

  return {
    plugins: [react(), ...(env.HTTPS === "true" ? [basicSsl()] : [])],
    envPrefix: "REACT_APP_",
    base: env.PUBLIC_URL || "/",
    server: {
      port: Number(env.PORT || "3000"),
      strictPort: true,
    },
    build: {
      outDir: "build",
      sourcemap: true,
    },
    test: {
      environment: "happy-dom",
      setupFiles: ["./src/setupTests.ts"],
    },
  };
});
