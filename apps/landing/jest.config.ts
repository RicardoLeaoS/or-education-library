import type { Config } from "jest";

const config: Config = {
  displayName: "landing-unit",
  preset: "../../jest.preset.js",
  testEnvironment: "jsdom",
  moduleNameMapper: {
    "^@copy$": "<rootDir>/lib/copy.ts",
    "^@analytics$": "<rootDir>/lib/analytics.ts",
    "^@validators$": "<rootDir>/lib/validators.ts",
    "^@components/(.*)$": "<rootDir>/components/$1"
  },
  setupFilesAfterEnv: ["<rootDir>/jest.setup.ts"]
};

export default config;
