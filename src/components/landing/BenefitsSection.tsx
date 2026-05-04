"use client";

import { Card } from "@/components/ui";
import { benefits } from "@/data/benefits";
import { useLanguage } from "@/hooks/useLanguage";

export function BenefitsSection() {
  const { language, t } = useLanguage();

  return (
    <section className="py-10 sm:py-14">
      <div className="max-w-2xl">
        <h2 className="text-2xl font-semibold tracking-tight text-ink">
          {t.landing.benefitsTitle}
        </h2>
        <p className="mt-3 text-sm leading-6 text-slate-600">
          {t.landing.benefitsDescription}
        </p>
      </div>
      <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {benefits[language].map((benefit) => (
          <Card className="p-5 hover:-translate-y-0.5" key={benefit.title}>
            <h3 className="text-base font-semibold text-ink">{benefit.title}</h3>
            <p className="mt-3 text-sm leading-6 text-slate-600">{benefit.description}</p>
          </Card>
        ))}
      </div>
    </section>
  );
}
