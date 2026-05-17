"use client";

import { Badge, Card } from "@/components/ui";
import { useLanguage } from "@/hooks/useLanguage";

export function StaticQRSection() {
  const { t } = useLanguage();

  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6">
      <Card className="p-5 sm:p-7">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1fr] lg:items-start">
          <div className="max-w-xl">
            <Badge>{t.qr.staticQr}</Badge>
            <p className="mt-5 text-xs font-semibold uppercase tracking-[0.18em] text-accent">
              {t.landing.staticQrTitle}
            </p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
              {t.landing.staticQrFocusedTitle}
            </h2>
            <p className="mt-4 text-sm leading-7 text-slate-600">
              {t.landing.staticQrDescription}
            </p>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2">
            {t.landing.staticQrItems.map((item) => (
              <li
                className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-4 text-sm font-medium leading-6 text-slate-700"
                key={item}
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </Card>
    </section>
  );
}
