import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

export async function generateJsDoc(input: {
  name: string;
  params: string[];
  returnType: string;
  decorators: string[];
  context: "controller" | "service" | "function";
}) {
  const prompt = `
Generate a concise JSDoc comment for a TypeScript ${input.context}.

Rules:
- Return ONLY a JSDoc block
- Do NOT include code
- Be accurate and concise
- Use @param and @returns

Method name: ${input.name}
Decorators: ${input.decorators.join(", ") || "None"}
Parameters: ${input.params.join(", ")}
Return type: ${input.returnType}
`;

  const res = await client.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [{ role: "user", content: prompt }]
  });

  return res.choices[0].message.content?.trim();
}