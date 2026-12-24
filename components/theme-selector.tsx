"use client";

import { Monitor, Moon, Sun } from "lucide-react";
import { useSyncExternalStore } from "react";
import {
  getThemeMode,
  setThemeMode,
  subscribeToTheme,
  type ThemeMode,
} from "@/lib/theme";

const options: Array<{
  value: ThemeMode;
  label: string;
  icon: typeof Monitor;
}> = [
  { value: "system", label: "Auto", icon: Monitor },
  { value: "light", label: "Light", icon: Sun },
  { value: "dark", label: "Dark", icon: Moon },
];

export function ThemeSelector({
  variant = "compact",
  className = "",
}: {
  variant?: "compact" | "full";
  className?: string;
}) {
  const mode = useSyncExternalStore(
    subscribeToTheme,
    getThemeMode,
    () => "system" as ThemeMode,
  );
  const full = variant === "full";

  return (
    <div
      role="group"
      aria-label="Color theme"
      className={`ph-theme${full ? " ph-theme--full" : ""}${className ? ` ${className}` : ""}`}
    >
      {options.map((option) => {
        const active = mode === option.value;
        const Icon = option.icon;
        return (
          <button
            key={option.value}
            type="button"
            data-theme-option={option.value}
            aria-pressed={active}
            title={full ? undefined : `${option.label} theme`}
            onClick={() => setThemeMode(option.value)}
            className={`ph-theme-btn${active ? " is-active" : ""}`}
          >
            {full ? <Icon className="ph-theme-icon" aria-hidden="true" /> : null}
            <span>{option.label}</span>
          </button>
        );
      })}
    </div>
  );
}
