#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";

const vitalsFile = process.argv[2] ?? path.resolve(process.cwd(), "apps/landing/.web-vitals.json");

if (!fs.existsSync(vitalsFile)) {
  console.log("Nenhum relatório de Web Vitals encontrado em", vitalsFile);
  process.exit(0);
}

const data = JSON.parse(fs.readFileSync(vitalsFile, "utf-8"));
console.table(data.metrics ?? []);
