"use client";

import { AccountButton } from "@/components/account/AccountButton";
import { Badge } from "@/components/ui";
import { useLanguage } from "@/hooks/useLanguage";
import { LanguageToggle } from "./LanguageToggle";

export function Header() {
  const { t } = useLanguage();

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/82 shadow-sm shadow-slate-950/5 backdrop-blur-2xl">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
        <div className="flex min-w-0 items-center gap-3">
          <div className="relative grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-sky-400 via-violet to-tech text-sm font-black text-white shadow-lg shadow-sky-500/25">
            QR
            <span className="absolute -right-1 -top-1 h-3 w-3 rounded-full bg-gold ring-2 ring-white" />
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold tracking-tight text-ink">
              {t.common.appName}
            </p>
            <p className="truncate text-xs text-slate-600">{t.header.subtitle}</p>
          </div>
          <div className="hidden sm:block">
            <Badge>{t.header.badge}</Badge>
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <LanguageToggle />
          <AccountButton />
        </div>
      </div>
    </header>
  );
}
