import react from "@vitejs/plugin-react";
import { playwright } from "@vitest/browser-playwright";
import { loadEnv } from "vite";
import tsconfigPaths from "vite-tsconfig-paths";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [react(), tsconfigPaths()],
  test: {
    setupFiles: [],
    typecheck: {
      tsconfig: "tsconfig.test.json",
    },
    coverage: {
      include: ["src/**/*"],
    },
    projects: [
      {
        test: {
          name: "unit",
          globals: true,
          setupFiles: [],
          deps: {
            optimizer: {
              web: {
                include: ["react", "react-dom"],
              },
            },
          },
          include: ["tests/unit/**/*.test.{ts,tsx,js,jsx}"],
          environment: "jsdom",
        },
      },
      {
        test: {
          name: "ui",
          globals: true,
          setupFiles: [],
          deps: {
            optimizer: {
              web: {
                include: ["react", "react-dom"],
              },
            },
          },
          include: ["tests/ui/**/*.test.{ts,tsx,js,jsx}"],
          browser: {
            enabled: true,
            headless: true,
            provider: playwright(),
            screenshotDirectory: "vitest-test-results",
            instances: [{ browser: "chromium" }],
          },
        },
      },
      {
        test: {
          name: "e2e",
          globals: true,
          setupFiles: [],
          deps: {
            optimizer: {
              web: {
                include: ["react", "react-dom"],
              },
            },
          },
          include: ["tests/e2e/**/*.test.{ts,tsx,js,jsx}"],
          browser: {
            enabled: true,
            headless: true,
            provider: playwright(),
          },
        },
      },
    ],
    env: loadEnv("", process.cwd(), ""),
  },
});
