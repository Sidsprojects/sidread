#!/usr/bin/env node

import { Command } from "commander";
import readline from "readline";
import { analyzeFile } from "./parser";
import { saveApiKey, clearApiKey, getApiKey } from "./config";

const program = new Command();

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
      console.log(
        getApiKey() ? "✅ API key is set" : "❌ API key not found"
      );
      return;
    }

    if (options.clear) {
      clearApiKey();
      console.log("🧹 API key removed");
      return;
    }

    const rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout
    });

    rl.question("Enter your OpenAI API key: ", (answer) => {
      saveApiKey(answer.trim());
      console.log("✅ API key saved successfully");
      rl.close();
    });
  });

program
  .argument("<file>")
  .description("Analyze a TypeScript file")
  .action(async (file) => {
    await analyzeFile(file);
  });

program.parse();
