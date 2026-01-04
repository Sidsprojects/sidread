"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateJsDoc = generateJsDoc;
async function callOllama(prompt) {
    try {
        const res = await fetch("http://localhost:11434/api/generate", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                model: "deepseek-coder:6.7b",
                prompt,
                stream: false
            })
        });
        if (!res.ok) {
            const err = await res.text();
            console.error("Ollama error:", err);
            return null;
        }
        const data = await res.json();
        return data.response?.trim() ?? null;
    }
    catch (err) {
        console.error("Ollama fetch failed:", err);
        return null;
    }
}
function fallbackJsDoc(input) {
    const params = input.params
        .map(p => ` * @param ${p}`)
        .join("\n");
    return `
/**
 * ${input.name}
 *
${params}
 * @returns ${input.returnType}
 */
  `.trim();
}
async function generateJsDoc(input) {
    const prompt = `
Generate a concise JSDoc comment for a TypeScript ${input.context}.
Return ONLY a valid JSDoc block.

Method name: ${input.name}
Parameters: ${input.params.join(", ")}
Return type: ${input.returnType}
Decorators: ${input.decorators.join(", ")}
`;
    // 1️⃣ Try local AI (Ollama)
    const aiResult = await callOllama(prompt);
    console.log("Hello AI result :-", aiResult);
    if (aiResult)
        return aiResult;
    // 2️⃣ Fallback (always works)
    return fallbackJsDoc(input);
}
