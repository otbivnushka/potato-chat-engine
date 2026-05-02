export type BotOutputType = "command" | "preset" | "ai";

export interface BotInput {
  message: string;
  userId?: string;
  sessionId?: string;
  metadata?: Record<string, unknown>;
}

export interface BotOutput {
  type: BotOutputType;
  content: string;
}

export interface CommandContext {
  input: BotInput;
  commandName: string;
  args: string[];
}

export interface CommandHandler {
  name: string;
  description: string;
  execute(context: CommandContext): Promise<BotOutput> | BotOutput;
}

export interface PresetMatch {
  key: string;
  output: BotOutput;
}

export interface PresetRule {
  keywords: string[];
  responses: string[];
}

export interface AIConfig {
  apiKey?: string;
  model?: string;
  systemInstruction?: string;
}

export interface ProcessorConfig {
  commands?: CommandHandler[];
  presets?: PresetRule[];
  ai?: AIConfig;
}
