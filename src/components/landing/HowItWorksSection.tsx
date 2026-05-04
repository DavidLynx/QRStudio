"use client";

import { Card } from "@/components/ui";
import { useLanguage } from "@/hooks/useLanguage";

export function HowItWorksSection() {
  const { t } = useLanguage();

  return (
    <section className="py-10 sm:py-14">
      <div className="max-w-2xl">
        <h2 className="text-2xl font-semibold tracking-tight text-ink">
          {t.landing.howItWorksTitle}
        </h2>
        <p className="mt-3 text-sm leading-6 text-slate-600">
          {t.landing.howItWorksDescription}
        </p>
      </div>
      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        {t.landing.steps.map((step, index) => (
          <Card className="p-5 hover:-translate-y-0.5" key={step.title}>
            <div className="grid h-9 w-9 place-items-center rounded-lg bg-gradient-to-br from-blue-600 to-cyan-500 text-sm font-bold text-white shadow-lg shadow-blue-500/20">
              {index + 1}
            </div>
            <h3 className="mt-4 text-base font-semibold text-ink">{step.title}</h3>
            <p className="mt-3 text-sm leading-6 text-slate-600">{step.description}</p>
          </Card>
        ))}
      </div>
    </section>
  );
}
