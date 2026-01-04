#!/usr/bin/env node
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const commander_1 = require("commander");
const readline_1 = __importDefault(require("readline"));
const parser_1 = require("./parser");
const config_1 = require("./config");
const program = new commander_1.Command();
program
    .name("sidread")
    .description("AI-powered TypeScript documentation generator");
program
    .command("auth")
    .description("Set or manage OpenAI API key")
    .option("--clear", "Remove stored API key")
    .option("--status", "Check if API key is set")
    .action((options) => {
    if (options.status) {
        console.log((0, config_1.getApiKey)() ? "✅ API key is set" : "❌ API key not found");
        return;
    }
    if (options.clear) {
        (0, config_1.clearApiKey)();
        console.log("🧹 API key removed");
        return;
    }
    const rl = readline_1.default.createInterface({
        input: process.stdin,
        output: process.stdout
    });
    rl.question("Enter your OpenAI API key: ", (answer) => {
        (0, config_1.saveApiKey)(answer.trim());
        console.log("✅ API key saved successfully");
        rl.close();
    });
});
program
    .argument("<file>")
    .description("Analyze a TypeScript file")
    .action(async (file) => {
    await (0, parser_1.analyzeFile)(file);
});
program.parse();
