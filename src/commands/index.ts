import type { BotInput, BotOutput, CommandContext, CommandHandler } from "../core/types.js";

function createCommandOutput(content: string): BotOutput {
  return {
    type: "command",
    content
  };
}

class StaticCommand implements CommandHandler {
  constructor(
    public readonly name: string,
    public readonly description: string,
    private readonly resolver: (context: CommandContext) => BotOutput
  ) {}

  execute(context: CommandContext): BotOutput {
    return this.resolver(context);
  }
}

function formatDate(date: Date): string {
  return new Intl.DateTimeFormat("ru-RU", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).format(date);
}

function formatTime(date: Date): string {
  return new Intl.DateTimeFormat("ru-RU", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit"
  }).format(date);
}

export const defaultCommands: CommandHandler[] = [];

const helpCommand = new StaticCommand(
  "help",
  "Возвращает сообщение с описанием всех команд.",
  () => {
    const commandsDescription = defaultCommands
      .map((command) => `/${command.name} - ${command.description}`)
      .join("\n");

    return createCommandOutput(commandsDescription);
  }
);

defaultCommands.push(
  helpCommand,
  new StaticCommand("date", "Возвращает сообщение с текущей датой.", () =>
    createCommandOutput(`Сейчас ${formatDate(new Date())}`)
  ),
  new StaticCommand("time", "Возвращает сообщение с текущим временем.", () =>
    createCommandOutput(`Сейчас ${formatTime(new Date())}`)
  ),
  new StaticCommand("stats", "Возвращает заглушку статистики.", () =>
    createCommandOutput("это stats")
  ),
  new StaticCommand("history", "Возвращает заглушку истории.", () =>
    createCommandOutput("это history")
  ),
  new StaticCommand("search", "Возвращает заглушку поиска.", () =>
    createCommandOutput("это search")
  ),
  new StaticCommand("filter", "Возвращает заглушку фильтра.", () =>
    createCommandOutput("это filter")
  )
);

export function isCommandMessage(input: BotInput): boolean {
  return input.message.trim().startsWith("/");
}

export function parseCommand(input: BotInput): CommandContext | null {
  if (!isCommandMessage(input)) {
    return null;
  }

  const [rawCommand = "", ...args] = input.message.trim().slice(1).split(/\s+/);
  const commandName = rawCommand.toLowerCase();

  if (!commandName) {
    return null;
  }

  return {
    input,
    commandName,
    args
  };
}

export async function handleCommand(
  input: BotInput,
  commands: CommandHandler[] = defaultCommands
): Promise<BotOutput | null> {
  const context = parseCommand(input);

  if (!context) {
    return null;
  }

  const handler = commands.find((command) => command.name === context.commandName);

  if (!handler) {
    return {
      type: "command",
      content: `Unknown command: /${context.commandName}`
    };
  }

  return handler.execute(context);
}
