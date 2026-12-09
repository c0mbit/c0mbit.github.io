import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { isLanguage } from "../../i18n/languages";
import { useI18n } from "../../i18n/LanguageProvider";
import {
  buildOutput,
  parseCommand,
  suggestedCommands,
  type TerminalTone,
} from "./terminalCommands";

interface HistoryEntry {
  id: number;
  input: string;
}

const initialHistory: readonly HistoryEntry[] = [{ id: 0, input: "whoami" }];

const toneClasses: Record<TerminalTone, string> = {
  default: "text-paper",
  accent: "text-accent",
  muted: "text-muted",
  error: "text-amber-400",
};

export function Terminal() {
  const { dictionary, setLanguage } = useI18n();
  const { terminal } = dictionary;
  const [history, setHistory] = useState<readonly HistoryEntry[]>(initialHistory);
  const [draft, setDraft] = useState("");
  const [recallIndex, setRecallIndex] = useState<number | null>(null);
  const [wasCleared, setWasCleared] = useState(false);
  const nextId = useRef(1);
  const hasMounted = useRef(false);
  const bodyRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!hasMounted.current) {
      hasMounted.current = true;
      return;
    }
    const body = bodyRef.current;
    if (body !== null) {
      body.scrollTop = body.scrollHeight;
    }
  }, [history]);

  const execute = (rawInput: string) => {
    const trimmed = rawInput.trim();
    if (trimmed === "") {
      return;
    }
    const parsed = parseCommand(trimmed);
    setRecallIndex(null);
    setDraft("");

    if (parsed.name === "clear") {
      setHistory([]);
      setWasCleared(true);
      return;
    }

    const id = nextId.current++;
    setHistory((previous) => [...previous, { id, input: trimmed }]);

    if (parsed.name === "lang" && isLanguage(parsed.args[0])) {
      setLanguage(parsed.args[0]);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    execute(draft);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    const previousInputs = history.map((entry) => entry.input);

    if (event.key === "ArrowUp" && previousInputs.length > 0) {
      event.preventDefault();
      const target = recallIndex === null ? previousInputs.length - 1 : Math.max(0, recallIndex - 1);
      setRecallIndex(target);
      setDraft(previousInputs[target]);
    }

    if (event.key === "ArrowDown" && recallIndex !== null) {
      event.preventDefault();
      const target = recallIndex + 1;
      if (target >= previousInputs.length) {
        setRecallIndex(null);
        setDraft("");
      } else {
        setRecallIndex(target);
        setDraft(previousInputs[target]);
      }
    }
  };

  const runSuggestion = (command: string) => {
    execute(command);
    inputRef.current?.focus({ preventScroll: true });
  };

  return (
    <div className="border border-line bg-carbon font-mono text-[13px] leading-relaxed">
      <div className="flex items-center justify-between border-b border-line px-4 py-2.5">
        <span className="text-xs text-muted">{terminal.title}</span>
        <span className="flex gap-1.5" aria-hidden="true">
          <span className="h-2 w-2 border border-line" />
          <span className="h-2 w-2 border border-line" />
          <span className="h-2 w-2 bg-accent" />
        </span>
      </div>

      <div
        ref={bodyRef}
        role="log"
        aria-live="polite"
        aria-label={terminal.title}
        className="h-56 space-y-3 overflow-y-auto px-4 py-3"
      >
        {wasCleared ? <p className="text-muted">{terminal.clearedNote}</p> : null}
        {history.map((entry) => {
          const parsed = parseCommand(entry.input);
          return (
            <div key={entry.id}>
              <p className="text-paper">
                <span className="text-accent">$ </span>
                {entry.input}
              </p>
              {buildOutput(parsed, dictionary).map((outputLine, index) => (
                <p key={index} className={`whitespace-pre-wrap break-words ${toneClasses[outputLine.tone]}`}>
                  {outputLine.text}
                </p>
              ))}
              {!wasCleared && entry.id === 0 ? (
                <p className="mt-2 text-muted">{terminal.welcome}</p>
              ) : null}
            </div>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center gap-2 border-t border-line px-4 py-2">
        <span className="text-xs text-muted">{terminal.hint}</span>
        {suggestedCommands.map((command) => (
          <button
            key={command}
            type="button"
            onClick={() => runSuggestion(command)}
            className="border border-line px-2 py-0.5 text-xs text-muted transition-colors duration-150 hover:border-accent hover:text-accent"
          >
            {command}
          </button>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="flex items-center gap-2 border-t border-line px-4 py-2.5">
        <label htmlFor="terminal-input" className="text-accent">
          $
        </label>
        <input
          id="terminal-input"
          ref={inputRef}
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={terminal.placeholder}
          aria-label={terminal.placeholder}
          autoComplete="off"
          autoCapitalize="off"
          spellCheck={false}
          className="min-w-0 flex-1 bg-transparent text-paper placeholder:text-zinc-600 focus:outline-none focus-visible:outline-none"
        />
      </form>
    </div>
  );
}
