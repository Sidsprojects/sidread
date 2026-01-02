"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const commander_1 = require("commander");
const parser_1 = require("./parser");
const program = new commander_1.Command();
program.name("sidread").description("AI powered typescript code reader").argument("<file>", "Typescript file to analyze").action(async (file) => {
    await (0, parser_1.analyzeFile)(file);
});
program.parse();
