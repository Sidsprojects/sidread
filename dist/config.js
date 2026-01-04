"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.saveApiKey = saveApiKey;
exports.getApiKey = getApiKey;
exports.clearApiKey = clearApiKey;
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
const os_1 = __importDefault(require("os"));
const CONFIG_DIR = path_1.default.join(os_1.default.homedir(), ".sidread");
const CONFIG_FILE = path_1.default.join(CONFIG_DIR, "config.json");
function saveApiKey(apiKey) {
    if (!fs_1.default.existsSync(CONFIG_DIR)) {
        fs_1.default.mkdirSync(CONFIG_DIR);
    }
    fs_1.default.writeFileSync(CONFIG_FILE, JSON.stringify({ openaiApiKey: apiKey }, null, 2), { mode: 0o600 });
}
function getApiKey() {
    if (!fs_1.default.existsSync(CONFIG_FILE))
        return null;
    const raw = fs_1.default.readFileSync(CONFIG_FILE, "utf-8");
    return JSON.parse(raw).openaiApiKey || null;
}
function clearApiKey() {
    if (fs_1.default.existsSync(CONFIG_FILE)) {
        fs_1.default.unlinkSync(CONFIG_FILE);
    }
}
