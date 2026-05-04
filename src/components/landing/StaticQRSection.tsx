"use client";

import { Card } from "@/components/ui";
import { useLanguage } from "@/hooks/useLanguage";

export function StaticQRSection() {
  const { t } = useLanguage();

  return (
    <section className="py-10 sm:py-14">
      <Card className="grid gap-8 p-5 sm:p-6 lg:grid-cols-[0.9fr_0.7fr]">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
            {t.landing.staticQrTitle}
          </p>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight text-ink">
            {t.landing.staticQrFocusedTitle}
          </h2>
          <p className="mt-4 text-sm leading-7 text-slate-600">
            {t.landing.staticQrDescription}
          </p>
        </div>
        <ul className="grid gap-3">
          {t.landing.staticQrItems.map((item) => (
            <li
              className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm leading-6 text-slate-700"
              key={item}
            >
              {item}
            </li>
          ))}
        </ul>
      </Card>
    </section>
  );
}
