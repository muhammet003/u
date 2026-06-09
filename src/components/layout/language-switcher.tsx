"use client";

import { useLocale } from "next-intl";
import { Globe } from "lucide-react";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { useParams } from "next/navigation";

const localeLabels: Record<string, string> = {
  tr: "TR",
  ar: "AR",
};

const localeNames: Record<string, string> = {
  tr: "Türkçe",
  ar: "العربية",
};

export function LanguageSwitcher({ className }: { className?: string }) {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const params = useParams();

  function handleSwitch(nextLocale: string) {
    router.replace(
      // @ts-expect-error -- pathname comes from typed navigation, params may include dynamic segments
      { pathname, params },
      { locale: nextLocale }
    );
  }

  return (
    <div className={`group relative ${className ?? ""}`}>
      <button
        type="button"
        className="inline-flex h-10 items-center gap-2 rounded-full border border-border-color px-3 text-sm font-semibold text-foreground transition-colors hover:border-gold hover:text-gold"
        aria-haspopup="listbox"
      >
        <Globe className="h-4 w-4" />
        {localeLabels[locale]}
      </button>
      <div className="invisible absolute end-0 z-50 mt-2 w-36 origin-top-end rounded-xl border border-border-color bg-background p-1.5 opacity-0 shadow-lg shadow-navy/10 transition-all duration-150 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
        {routing.locales.map((loc) => (
          <button
            key={loc}
            type="button"
            onClick={() => handleSwitch(loc)}
            className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm transition-colors hover:bg-surface ${
              loc === locale ? "font-semibold text-gold" : "text-foreground/80"
            }`}
          >
            <span>{localeNames[loc]}</span>
            <span className="text-xs text-foreground/50">{localeLabels[loc]}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
