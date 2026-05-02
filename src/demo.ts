import { processMessage } from "./index.js";

const run = async () => {
  const aiConfig = {
    apiKey: "AIzaSyDDx2EjAQ32UduWWU30fQE2m2iDP-B-WbQ",
    model: "gemini-2.5-flash-lite",
    systemInstruction: "Отвечай коротко и по делу на русском языке."
  };
  const messages = [
    "/help",
    "/date",
    "/time",
    "/stats",
    "/history",
    "/search",
    "/filter",
    "какого цвета трава одно слово",
    "linux server",
    "thanks",
    "bye",
    "hello there",
  ];

  for (const message of messages) {
    const result = await processMessage({ message }, { ai: aiConfig });
    console.log(`\n> ${message}`);
    console.log(result);
  }
};

run();
