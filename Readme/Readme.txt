# SidRead 🧠📄
AI-powered JSDoc generator for TypeScript — runs locally, no cloud, no keys.

SidRead is a CLI tool that automatically generates meaningful JSDoc comments for your TypeScript code by understanding the actual implementation, not just function names.

It works out of the box, uses local AI via Ollama, and never sends your code anywhere.

---

## ✨ Features

- Generates human-readable JSDoc comments
- Understands what the function actually does (uses implementation)
- Supports:
  - Standalone functions
  - Class methods
  - NestJS controllers & services
- Uses local AI (Ollama) — no API keys, no billing
- Safe & private — code never leaves your machine
- Falls back gracefully if AI is unavailable
- Clean output (no absolute paths, no `any`, no junk)

---

## 🔐 Privacy & Security

SidRead is local-first by design.

- No cloud calls
- No API keys
- No telemetry
- No data collection
- Works offline (after model download)

Your source code never leaves your computer.

---

## 📦 Installation

Install SidRead globally:

```bash
npm install -g sidread


Install Local AI (Recommended)

SidRead works without AI, but for best results, install Ollama (free).

1. Install Ollama

https://ollama.com

2. Download a model (one-time)

Recommended (best for code):

ollama pull deepseek-coder:6.7b


Lighter alternative:

ollama pull mistral


Ollama runs automatically in the background after installation.

🚀 Usage

Generate documentation for a TypeScript file:

sidread index.ts


SidRead will:

Detect local AI (Ollama)

Generate meaningful JSDoc comments

Insert them directly into the file

✏️ Example

Before:

export function calculateAverageRating(ratings: number[]): number {
  const sum = ratings.reduce((a, b) => a + b, 0);
  return sum / ratings.length;
}


After:

/**
 * Calculates the average value from an array of numeric ratings.
 *
 * @param ratings Array of numeric rating values
 * @returns The average rating value
 */
export function calculateAverageRating(ratings: number[]): number {
  const sum = ratings.reduce((a, b) => a + b, 0);
  return sum / ratings.length;
}

🔄 Regenerating Comments

To remove existing comments and regenerate them:

sidread index.ts --force


This clears old JSDoc and generates fresh comments.

🧠 How SidRead Works
TypeScript file
      ↓
AST parsing (ts-morph)
      ↓
Extract functions + implementation
      ↓
Local AI (Ollama)
      ↓
Normalized JSDoc
      ↓
Written back to file


No cloud. No keys. No hidden behavior.

⚠️ Notes

SidRead modifies files in place

Using Git is recommended to review diffs

AI output may vary slightly depending on the model used

🛣️ Roadmap

--dry mode (preview changes)

Folder recursion (sidread src/)

Model selection flag

Arrow function support

Optional cloud AI providers

🤝 Contributing

Issues and pull requests are welcome.

Built with:

TypeScript

ts-morph

Ollama