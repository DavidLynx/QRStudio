"use client";

import { useLanguage } from "@/hooks/useLanguage";

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6">
      <div className="flex flex-col gap-4 border-t border-slate-200 pt-6 text-sm text-slate-600 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-semibold text-ink">QR Studio</p>
          <p className="mt-1">{t.footer.productType}</p>
        </div>
        <div className="space-y-1 sm:text-right">
          <p>{t.footer.byline}</p>
          <p>{t.footer.promise}</p>
        </div>
      </div>
    </footer>
  );
}
