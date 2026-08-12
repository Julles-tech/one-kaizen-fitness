"use client";

import { Moon, Sun } from "lucide-react";
import { cn } from "@/lib/utils";
import { useIsDarkMode } from "@/lib/use-media-query";

export function ThemeToggle({ className }: { className?: string }) {
  const isDark = useIsDarkMode();

  function toggle() {
    const next = !document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Toggle dark mode"
      className={cn(
        "focus-ring inline-flex h-9 w-9 items-center justify-center rounded-sm border border-line text-ink transition-colors hover:border-electric hover:text-electric",
        className
      )}
    >
      {isDark ? <Sun size={16} /> : <Moon size={16} />}
    </button>
  );
}
