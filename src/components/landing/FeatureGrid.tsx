"use client";

import { Card } from "@/components/ui";
import { benefits } from "@/data/benefits";
import { useLanguage } from "@/hooks/useLanguage";

export function FeatureGrid() {
  const { language, t } = useLanguage();

  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6" id="features">
      <div className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
          {t.landing.eyebrow}
        </p>
        <h2 className="mt-3 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
          {t.landing.featuresTitle}
        </h2>
        <p className="mt-3 text-sm leading-7 text-slate-600">
          {t.landing.benefitsDescription}
        </p>
      </div>
      <div className="mt-7 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {benefits[language].map((benefit, index) => (
          <Card className="p-5" key={benefit.title}>
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-blue-50 text-sm font-bold text-blue-700">
              {String(index + 1).padStart(2, "0")}
            </div>
            <h3 className="mt-4 text-base font-semibold text-ink">{benefit.title}</h3>
            <p className="mt-3 text-sm leading-6 text-slate-600">{benefit.description}</p>
          </Card>
        ))}
      </div>
    </section>
  );
}
