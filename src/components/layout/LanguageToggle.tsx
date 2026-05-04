"use client";

import { useLanguage } from "@/hooks/useLanguage";

export function LanguageToggle() {
  const { language, setLanguage, t } = useLanguage();

  return (
    <div
      aria-label={t.header.languageLabel}
      className="grid grid-cols-2 rounded-lg border border-slate-200 bg-slate-100/80 p-1 text-xs font-semibold shadow-sm backdrop-blur-xl"
      role="group"
    >
      {(["es", "en"] as const).map((option) => (
        <button
          aria-pressed={language === option}
          className="rounded-md px-2.5 py-1.5 text-slate-600 transition hover:bg-white hover:text-ink data-[active=true]:bg-white data-[active=true]:text-blue-700 data-[active=true]:shadow-sm"
          data-active={language === option}
          key={option}
          onClick={() => setLanguage(option)}
          type="button"
        >
          {option.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
