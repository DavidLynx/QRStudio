"use client";

import { Badge, Card } from "@/components/ui";
import { useLanguage } from "@/hooks/useLanguage";

export function DifferentiationSection() {
  const { t } = useLanguage();

  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6">
      <Card className="overflow-hidden p-5 sm:p-7">
        <div className="mx-auto max-w-3xl text-center">
          <Badge>{t.qr.staticQr}</Badge>
          <h2 className="mt-5 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            {t.landing.differentiationTitle}
          </h2>
          <p className="mt-4 text-sm leading-7 text-slate-600">
            {t.landing.differentiationDescription}
          </p>
        </div>
        <div className="mt-7 grid gap-3 sm:grid-cols-2">
          {t.landing.differentiationItems.map((item) => (
            <div
              className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-4 text-sm font-medium leading-6 text-slate-700"
              key={item}
            >
              {item}
            </div>
          ))}
        </div>
      </Card>
    </section>
  );
}
