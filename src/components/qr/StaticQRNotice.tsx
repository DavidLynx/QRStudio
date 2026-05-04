import { useLanguage } from "@/hooks/useLanguage";

export function StaticQRNotice() {
  const { t } = useLanguage();

  return (
    <aside className="rounded-lg border border-teal-100 bg-teal-50/80 p-4 text-sm leading-6 text-teal-950">
      {t.qr.notice}
    </aside>
  );
}
