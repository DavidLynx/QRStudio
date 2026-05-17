"use client";

import { Card } from "@/components/ui";
import { useLanguage } from "@/hooks/useLanguage";

export function HowItWorksPreview() {
  const { t } = useLanguage();

  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6" id="how-it-works">
      <div className="grid gap-6 lg:grid-cols-[0.75fr_1fr] lg:items-start">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            {t.landing.howItWorksTitle}
          </h2>
          <p className="mt-3 text-sm leading-7 text-slate-600">
            {t.landing.howItWorksDescription}
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {t.landing.steps.map((step, index) => (
            <Card className="p-5" key={step.title}>
              <div className="grid h-9 w-9 place-items-center rounded-lg bg-gradient-to-br from-blue-600 to-cyan-500 text-sm font-bold text-white shadow-lg shadow-blue-500/20">
                {index + 1}
              </div>
              <h3 className="mt-4 text-base font-semibold text-ink">{step.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">{step.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
