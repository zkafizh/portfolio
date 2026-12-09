"use client";

import { ArrowUpRight, Terminal } from "lucide-react";
import { useState } from "react";
import { profile } from "@/content/profile";

const staticRows = [
  { command: "whoami", output: profile.name },
  { command: "study", output: "President University · Informatics" },
  { command: "focus", output: profile.focus.join(" · ") },
  { command: "status", output: profile.availability },
];

const commandOutput: Record<string, string> = {
  whoami: profile.name,
  study: "President University · Informatics (Sep 2025 — present)",
  focus: profile.focus.join(" · "),
  status: profile.availability,
  contact: profile.email,
  github: profile.links.github.replace("https://", ""),
  help: "whoami · study · focus · status · contact · github · clear",
};

type Entry = {
  command: string;
  output: string;
};

export function HeroTerminal() {
  const [value, setValue] = useState("");
  const [entries, setEntries] = useState<Entry[]>([]);

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const command = value.trim().toLowerCase();
    if (!command) return;

    if (command === "clear") {
      setEntries([]);
    } else {
      setEntries((current) => [
        ...current,
        {
          command,
          output:
            commandOutput[command] ??
            `command not found: ${command}. Try “help”.`,
        },
      ]);
    }

    setValue("");
  }

  return (
    <figure className="border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-4 py-3">
        <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
          <Terminal className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
          azka@portfolio
        </span>
        <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
          identity.sh
        </span>
      </div>

      <div className="px-4 pb-4 pt-5 font-mono text-[12px] leading-[1.8]">
        {staticRows.map((row) => (
          <div key={row.command} className="mb-3 last:mb-0">
            <p className="text-paper">
              <span className="mr-2 text-accent" aria-hidden="true">
                $
              </span>
              {row.command}
            </p>
            <p className="whitespace-pre-wrap pl-5 text-muted">{row.output}</p>
          </div>
        ))}

        <div
          role="log"
          aria-live="polite"
          aria-relevant="additions"
          className="space-y-3"
        >
          {entries.map((entry, index) => (
            <div key={`${entry.command}-${index}`}>
              <p className="text-paper">
                <span className="mr-2 text-accent" aria-hidden="true">
                  $
                </span>
                {entry.command}
              </p>
              <p className="whitespace-pre-wrap pl-5 text-muted">
                {entry.output}
              </p>
            </div>
          ))}
        </div>

        <form
          onSubmit={submit}
          className="mt-4 flex items-center gap-2 border-t border-line pt-4"
        >
          <label htmlFor="terminal-command" className="sr-only">
            Terminal command
          </label>
          <span className="text-accent" aria-hidden="true">
            $
          </span>
          <input
            id="terminal-command"
            name="terminal-command"
            type="text"
            value={value}
            onChange={(event) => setValue(event.target.value)}
            autoComplete="off"
            autoCapitalize="none"
            spellCheck={false}
            maxLength={32}
            placeholder="type help"
            className="min-h-11 min-w-0 flex-1 bg-transparent font-mono text-[12px] text-paper placeholder:text-muted"
          />
          <button
            type="submit"
            className="inline-flex min-h-11 items-center gap-1 border border-line px-2.5 font-mono text-[11px] uppercase tracking-[0.1em] text-muted transition-colors duration-200 hover:border-accent hover:text-accent active:translate-y-px"
          >
            Run
            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
          </button>
        </form>
        <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.1em] text-muted">
          Try <span className="text-paper">help</span> ·{" "}
          <span className="text-paper">contact</span> ·{" "}
          <span className="text-paper">github</span>
        </p>
      </div>
    </figure>
  );
}
