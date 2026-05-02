export { generateAI } from "./ai/index.js";
export { defaultCommands, handleCommand, isCommandMessage, parseCommand } from "./commands/index.js";
export { processMessage } from "./core/processMessage.js";
export type {
  AIConfig,
  BotInput,
  BotOutput,
  BotOutputType,
  CommandContext,
  CommandHandler,
  PresetMatch,
  PresetRule,
  ProcessorConfig
} from "./core/types.js";
export { defaultPresets, findPresetMatch, handlePreset } from "./presets/index.js";
