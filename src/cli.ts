import {Command} from "commander"
import { analyzeFile } from "./parser";

const program = new Command()

program.name("sidread").description("AI powered typescript code reader").argument("<file>",
    "Typescript file to analyze"
).action(async (file) => {
    await analyzeFile(file);
})


program.parse()