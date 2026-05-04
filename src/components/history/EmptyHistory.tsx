import { useLanguage } from "@/hooks/useLanguage";

export function EmptyHistory() {
  const { t } = useLanguage();

  return (
    <div className="grid place-items-center rounded-lg border border-dashed border-slate-300 bg-white/80 p-8 text-center">
      <div className="grid h-12 w-12 place-items-center rounded-lg bg-slate-100 text-lg font-semibold text-ink">
        QR
      </div>
      <h3 className="mt-4 text-base font-semibold text-ink">{t.history.emptyTitle}</h3>
      <p className="mt-2 max-w-sm text-sm leading-6 text-slate-500">
        {t.history.emptyBody}
      </p>
    </div>
  );
}
