"use client";

import { useTheme } from "@/providers/theme-provider";
import type { ThemeMode } from "@/lib/theme/config";

interface ThemeToggleProps {
  label: string;
  darkLabel: string;
  lightLabel: string;
}

function ThemeButton({
  active,
  label,
  onClick,
}: {
  active: boolean;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={
        active
          ? "rounded px-2 py-1 text-xs font-medium text-foreground bg-surface-3"
          : "rounded px-2 py-1 text-xs text-foreground/70 hover:text-foreground"
      }
    >
      {label}
    </button>
  );
}

export function ThemeToggle({ label, darkLabel, lightLabel }: ThemeToggleProps) {
  const { theme, setTheme } = useTheme();

  const changeTheme = (nextTheme: ThemeMode): void => {
    if (theme === nextTheme) {
      return;
    }

    setTheme(nextTheme);
  };

  return (
    <div
      role="group"
      aria-label={label}
      className="inline-flex items-center gap-1 rounded-md border border-border/70 bg-surface-1/80 p-1"
    >
      <ThemeButton active={theme === "dark"} label={darkLabel} onClick={() => changeTheme("dark")} />
      <ThemeButton
        active={theme === "light"}
        label={lightLabel}
        onClick={() => changeTheme("light")}
      />
    </div>
  );
}
