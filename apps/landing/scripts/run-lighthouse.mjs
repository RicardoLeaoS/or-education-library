#!/usr/bin/env node
import { execSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const targetUrl = process.argv[2] ?? "http://localhost:3000";

try {
  execSync(`npx lighthouse ${targetUrl} --view --output=json --output-path=${resolve(__dirname, "../.lighthouse/latest.json")}`,
    {
      stdio: "inherit"
    }
  );
} catch (error) {
  console.error("Falha ao executar Lighthouse", error);
  process.exitCode = 1;
}
