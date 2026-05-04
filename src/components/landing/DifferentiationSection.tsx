"use client";

import { Badge, Card } from "@/components/ui";
import { useLanguage } from "@/hooks/useLanguage";

export function DifferentiationSection() {
  const { t } = useLanguage();

  return (
    <section className="py-10 sm:py-14">
      <Card className="grid gap-8 overflow-hidden p-5 sm:p-6 lg:grid-cols-[0.8fr_1fr]">
        <div>
          <Badge>{t.qr.staticQr}</Badge>
          <h2 className="mt-4 text-2xl font-semibold tracking-tight text-ink">
            {t.landing.differentiationTitle}
          </h2>
          <p className="mt-4 text-sm leading-7 text-slate-600">
            {t.landing.differentiationDescription}
          </p>
        </div>
        <div className="grid gap-3">
          {t.landing.differentiationItems.map((item) => (
            <div
              className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium leading-6 text-slate-700"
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
