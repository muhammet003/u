"use client";

import { Moon, Sun } from "lucide-react";
import { useTranslations } from "next-intl";
import { useTheme } from "./theme-provider";

export function ThemeToggle({ className }: { className?: string }) {
  const { theme, toggleTheme } = useTheme();
  const t = useTranslations("Theme");

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={t("toggle")}
      title={theme === "dark" ? t("light") : t("dark")}
      className={`inline-flex h-10 w-10 items-center justify-center rounded-full border border-border-color text-foreground transition-colors hover:border-gold hover:text-gold ${className ?? ""}`}
    >
      {theme === "dark" ? (
        <Sun className="h-[18px] w-[18px]" />
      ) : (
        <Moon className="h-[18px] w-[18px]" />
      )}
    </button>
  );
}
