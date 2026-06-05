import { readFileSync, readdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const messagesDir = join(__dirname, "../src/messages");

function flattenKeys(obj, prefix = "") {
  return Object.entries(obj).flatMap(([key, value]) => {
    const next = prefix ? `${prefix}.${key}` : key;
    if (value && typeof value === "object" && !Array.isArray(value)) {
      return flattenKeys(value, next);
    }
    return [next];
  });
}

const files = readdirSync(messagesDir).filter((f) => f.endsWith(".json"));
const keySets = Object.fromEntries(
  files.map((file) => {
    const content = JSON.parse(readFileSync(join(messagesDir, file), "utf8"));
    return [file, new Set(flattenKeys(content))];
  })
);

const [referenceFile, referenceKeys] = Object.entries(keySets)[0];
let hasError = false;

for (const [file, keys] of Object.entries(keySets)) {
  if (file === referenceFile) continue;

  for (const key of referenceKeys) {
    if (!keys.has(key)) {
      console.error(`Missing key "${key}" in ${file}`);
      hasError = true;
    }
  }

  for (const key of keys) {
    if (!referenceKeys.has(key)) {
      console.error(`Extra key "${key}" in ${file}`);
      hasError = true;
    }
  }
}

if (hasError) {
  process.exit(1);
}

console.log(`All ${files.length} message files have matching keys.`);
