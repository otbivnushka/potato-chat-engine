import type { BotInput, BotOutput, PresetMatch, PresetRule } from "../core/types.js";

export const defaultPresets: PresetRule[] = [
  {
    keywords: ["привет", "здравствуй", "hi", "hello", "хай", "добрый", "здарова"],
    responses: [
      "Привет.",
      "Здравствуйте.",
      "Привет, чем могу помочь?",
      "Здравствуйте, слушаю вас.",
      "Привет, давай разберемся."
    ]
  },
  {
    keywords: ["как дела", "как ты", "как поживаешь", "как оно"],
    responses: [
      "Все нормально, спасибо. А у тебя?",
      "Хорошо, работаю. Как у тебя дела?",
      "Все в порядке. Чем занимаешься?",
      "Нормально, без проблем. У тебя как?",
      "Все стабильно. Что у тебя нового?"
    ]
  },
  {
    keywords: ["пока", "до свидания", "bye", "goodbye", "выход", "quit"],
    responses: ["Пока.", "До свидания.", "Удачи.", "До встречи.", "Если что - обращайся."]
  },
  {
    keywords: ["помощь", "помоги", "не знаю", "что делать"],
    responses: [
      "Опиши проблему подробнее, я помогу.",
      "Давай разберемся, что именно нужно.",
      "Расскажи, что не получается.",
      "Можешь уточнить задачу?",
      "Я помогу, но нужно больше деталей."
    ]
  },
  {
    keywords: ["linux", "линукс"],
    responses: [
      "Linux - хорошая система. Что именно интересует?",
      "Могу помочь с Linux, уточни вопрос.",
      "Да, Linux. В чем именно нужна помощь?"
    ]
  },
  {
    keywords: ["спасибо", "благодарю", "thanks"],
    responses: ["Пожалуйста.", "Рад помочь.", "Обращайся.", "Всегда пожалуйста.", "Без проблем."]
  }
];

function pickResponse(responses: string[]): string {
  if (responses.length === 0) {
    return "";
  }

  const index = Math.floor(Math.random() * responses.length);
  return responses[index] ?? responses[0];
}

function normalizeText(value: string): string {
  return value.trim().toLowerCase();
}

function tokenize(value: string): string[] {
  return normalizeText(value)
    .split(/[^\p{L}\p{N}]+/gu)
    .filter(Boolean);
}

function matchesKeyword(message: string, tokens: string[], keyword: string): boolean {
  const normalizedKeyword = normalizeText(keyword);

  if (!normalizedKeyword) {
    return false;
  }

  if (normalizedKeyword.includes(" ")) {
    return message.includes(normalizedKeyword);
  }

  return tokens.includes(normalizedKeyword);
}

export function findPresetMatch(
  input: BotInput,
  presets: PresetRule[] = defaultPresets
): PresetMatch | null {
  const normalizedMessage = normalizeText(input.message);
  const messageTokens = tokenize(input.message);

  for (const preset of presets) {
    const matchedKeyword = preset.keywords.find((keyword) =>
      matchesKeyword(normalizedMessage, messageTokens, keyword)
    );

    if (matchedKeyword) {
      return {
        key: matchedKeyword,
        output: {
          type: "preset",
          content: pickResponse(preset.responses)
        }
      };
    }
  }

  return null;
}

export function handlePreset(
  input: BotInput,
  presets: PresetRule[] = defaultPresets
): BotOutput | null {
  return findPresetMatch(input, presets)?.output ?? null;
}
