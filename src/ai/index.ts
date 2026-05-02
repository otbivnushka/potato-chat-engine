import { GoogleGenAI } from "@google/genai";
import type { AIConfig, BotInput, BotOutput } from "../core/types.js";

const aiErrorResponses = [
  "Да, понял. Пожалуйста, подожди.",
  "Объясни, пожалуйста, подробнее.",
  "Скажи конкретнее: что ты хочешь?",
  "Сейчас разберемся, только дай мне больше информации."
];

function resolveApiKey(config: AIConfig): string | undefined {
  return config.apiKey ?? process.env.GOOGLE_API_KEY ?? process.env.GEMINI_API_KEY;
}

function pickRandomResponse(responses: string[]): string {
  const index = Math.floor(Math.random() * responses.length);
  return responses[index] ?? responses[0] ?? "";
}

function toTextContent(value: unknown): string {
  if (typeof value === "string" && value.trim()) {
    return value;
  }

  if (Array.isArray(value)) {
    const textParts = value
      .map((item) => {
        if (typeof item === "string") {
          return item;
        }

        if (
          item &&
          typeof item === "object" &&
          "text" in item &&
          typeof item.text === "string" &&
          item.text.trim()
        ) {
          return item.text;
        }

        return "";
      })
      .filter(Boolean);

    if (textParts.length > 0) {
      return textParts.join("\n");
    }
  }

  return "";
}

export async function generateAI(input: BotInput, config: AIConfig = {}): Promise<BotOutput> {
  const model = config.model ?? "gemini-2.5-flash-lite";
  const apiKey = resolveApiKey(config);

  if (!apiKey) {
    return {
      type: "ai",
      content: `AI response stub for: ${input.message}`
    };
  }

  try {
    const ai = new GoogleGenAI({ apiKey });
    const response = await ai.models.generateContent({
      model,
      contents: input.message,
      config: {
        systemInstruction: config.systemInstruction
      }
    });

    return {
      type: "ai",
      content: toTextContent(response.text) || "Empty AI response."
    };
  } catch {
    return {
      type: "ai",
      content: pickRandomResponse(aiErrorResponses)
    };
  }
}
