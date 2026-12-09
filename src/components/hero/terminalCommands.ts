import { profile, projects, stackGroupOrder, stackGroups } from "../../data/content";
import { isLanguage } from "../../i18n/languages";
import type { Dictionary } from "../../i18n/types";

export type TerminalTone = "default" | "accent" | "muted" | "error";

export interface TerminalLine {
  tone: TerminalTone;
  text: string;
}

export interface ParsedCommand {
  name: string;
  args: readonly string[];
}

export const commandNames = ["help", "whoami", "stack", "projects", "contact", "lang", "clear"] as const;

export type CommandName = (typeof commandNames)[number];

export const suggestedCommands: readonly CommandName[] = ["help", "whoami", "stack", "projects", "contact"];

export function parseCommand(raw: string): ParsedCommand {
  const [name = "", ...args] = raw.trim().split(/\s+/);
  return { name: name.toLowerCase(), args };
}

function isCommandName(name: string): name is CommandName {
  return (commandNames as readonly string[]).includes(name);
}

function line(text: string, tone: TerminalTone = "default"): TerminalLine {
  return { tone, text };
}

export function buildOutput(parsed: ParsedCommand, dictionary: Dictionary): readonly TerminalLine[] {
  const { terminal } = dictionary;

  if (!isCommandName(parsed.name)) {
    return [line(`${parsed.name}: ${terminal.unknownCommand}`, "error")];
  }

  switch (parsed.name) {
    case "help":
      return [
        line(terminal.helpHeader, "muted"),
        ...commandNames.map((name) => line(`  ${name.padEnd(9)}${terminal.commands[name]}`)),
      ];
    case "whoami":
      return terminal.whoami.map((text, index) => line(text, index === 0 ? "accent" : "default"));
    case "stack":
      return stackGroupOrder.map((id) => line(`${dictionary.stack.groups[id]}: ${stackGroups[id].join(", ")}`));
    case "projects":
      return projects.map((project) =>
        line(`  ${project.name} — ${dictionary.projects.items[project.id].category}`),
      );
    case "contact":
      return [
        line(`${dictionary.contact.emailLabel}: ${profile.email}`),
        line(`${dictionary.contact.phoneLabel}: ${profile.phone}`),
        line(`${dictionary.contact.githubLabel}: ${profile.github}`),
        line(`${dictionary.contact.linkedinLabel}: ${profile.linkedin}`),
      ];
    case "lang": {
      const target = parsed.args[0];
      return isLanguage(target)
        ? [line(`${terminal.langChanged} ${target.toUpperCase()}`, "accent")]
        : [line(terminal.langUsage, "error")];
    }
    case "clear":
      return [];
  }
}
