"use client";

import { useRef, useState } from "react";
import { profile } from "@/content/profile";

export type TerminalEntry = {
  command: string;
  output: string;
};

const terminalStaticRows: TerminalEntry[] = [
  { command: "whoami", output: profile.name },
  { command: "study", output: "President University · Informatics" },
  { command: "focus", output: profile.focus.join(" · ") },
  { command: "status", output: profile.availability },
];

const MAX_TERMINAL_ENTRIES = 50;

const terminalCommandOutput: Record<string, string> = {
  whoami: profile.name,
  study: "President University · Informatics (Sep 2025 — present)",
  focus: profile.focus.join(" · "),
  status: profile.availability,
  contact: profile.email,
  github: profile.links.github.replace("https://", ""),
  help: "whoami · study · focus · status · contact · github · clear",
};

/** The real interactive identity.sh command set. */
export function IdentityTerminal() {
  const [value, setValue] = useState("");
  const [entries, setEntries] = useState<TerminalEntry[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  function execute(raw: string) {
    const command = raw.trim().toLowerCase();
    if (!command) return;

    if (command === "clear") {
      setEntries([]);
    } else {
      setEntries((current) =>
        [
          ...current,
          {
            command,
            output:
              terminalCommandOutput[command] ??
              `command not found: ${command}. Try “help”.`,
          },
        ].slice(-MAX_TERMINAL_ENTRIES),
      );
    }

    setValue("");
    inputRef.current?.focus();
  }

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    execute(value);
  }

  return (
    <div className="ph-term">
      <div className="ph-term-static">
        {terminalStaticRows.map((row) => (
          <div key={row.command} className="ph-term-row">
            <span className="ph-term-prompt" aria-hidden="true">
              $
            </span>
            <span className="ph-term-cmd">{row.command}</span>
            <span className="ph-term-out">{row.output}</span>
          </div>
        ))}
      </div>

      <div
        role="log"
        aria-live="polite"
        aria-relevant="additions"
        aria-label="Terminal output"
        className={`ph-term-log${entries.length > 0 ? " has-entries" : ""}`}
      >
        {entries.map((entry, index) => (
          <div key={`${entry.command}-${index}`} className="ph-term-row">
            <span className="ph-term-prompt" aria-hidden="true">
              $
            </span>
            <span className="ph-term-cmd">{entry.command}</span>
            <span className="ph-term-out">{entry.output}</span>
          </div>
        ))}
      </div>

      <form onSubmit={submit} className="ph-term-form">
        <label htmlFor="ph-terminal-input" className="sr-only">
          Terminal command
        </label>
        <span className="ph-term-prompt" aria-hidden="true">
          $
        </span>
        <input
          ref={inputRef}
          id="ph-terminal-input"
          name="ph-terminal-input"
          type="text"
          value={value}
          onChange={(event) => setValue(event.target.value)}
          autoComplete="off"
          autoCapitalize="none"
          spellCheck={false}
          maxLength={32}
          enterKeyHint="send"
          placeholder="Type help"
          aria-describedby="ph-terminal-hint"
          className="ph-term-input"
        />
        <button type="submit" className="ph-term-run">
          Run
        </button>
      </form>
      <p id="ph-terminal-hint" className="ph-term-hint">
        Try <span>whoami</span>, <span>status</span>, <span>contact</span>, or{" "}
        <span>clear</span>.
      </p>
    </div>
  );
}
