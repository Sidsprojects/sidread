import fs from "fs";
import path from "path";
import os from "os";

const CONFIG_DIR = path.join(os.homedir(), ".sidread");
const CONFIG_FILE = path.join(CONFIG_DIR, "config.json");

export function saveApiKey(apiKey: string) {
  if (!fs.existsSync(CONFIG_DIR)) {
    fs.mkdirSync(CONFIG_DIR);
  }

  fs.writeFileSync(
    CONFIG_FILE,
    JSON.stringify({ openaiApiKey: apiKey }, null, 2),
    { mode: 0o600 }
  );
}

export function getApiKey(): string | null {
  if (!fs.existsSync(CONFIG_FILE)) return null;

  const raw = fs.readFileSync(CONFIG_FILE, "utf-8");
  return JSON.parse(raw).openaiApiKey || null;
}

export function clearApiKey() {
  if (fs.existsSync(CONFIG_FILE)) {
    fs.unlinkSync(CONFIG_FILE);
  }
}
