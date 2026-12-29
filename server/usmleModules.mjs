import { readFileSync, statSync } from "node:fs";

const moduleBankUrl = new URL("../data/usmle-module-bank.json", import.meta.url);
let cachedMtimeMs = null;
let cachedModules = null;

// A separate integrated bank: module questions never enter the subject directories.
export function readUsmleModules() {
  const { mtimeMs } = statSync(moduleBankUrl);
  if (cachedModules && cachedMtimeMs === mtimeMs) {
    return cachedModules;
  }
  const bank = JSON.parse(readFileSync(moduleBankUrl, "utf8"));
  cachedModules = bank.modules.map((module) => ({ ...module, questionCount: module.questions.length }));
  cachedMtimeMs = mtimeMs;
  return cachedModules;
}
