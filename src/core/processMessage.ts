import { generateAI } from "../ai/index.js";
import { defaultCommands, handleCommand } from "../commands/index.js";
import { defaultPresets, handlePreset } from "../presets/index.js";
import type { BotInput, BotOutput, ProcessorConfig } from "./types.js";

export async function processMessage(
  input: BotInput,
  config: ProcessorConfig = {}
): Promise<BotOutput> {
  const commandResult = await handleCommand(input, config.commands ?? defaultCommands);
  if (commandResult) {
    return commandResult;
  }

  const presetResult = handlePreset(input, config.presets ?? defaultPresets);
  if (presetResult) {
    return presetResult;
  }

  return generateAI(input, config.ai);
}
