"use client";

import { useCases } from "@/data/useCases";
import { useLanguage } from "@/hooks/useLanguage";

export function UseCasesSection() {
  const { language, t } = useLanguage();

  return (
    <section className="py-10 sm:py-14">
      <div className="max-w-2xl">
        <h2 className="text-2xl font-semibold tracking-tight text-ink">
          {t.landing.useCasesTitle}
        </h2>
        <p className="mt-3 text-sm leading-6 text-slate-600">
          {t.landing.useCasesDescription}
        </p>
      </div>
      <div className="mt-6 flex flex-wrap gap-2">
        {useCases[language].map((useCase) => (
          <span
            className="rounded-full border border-slate-200 bg-white/90 px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-sky-200 hover:bg-sky-50"
            key={useCase}
          >
            {useCase}
          </span>
        ))}
      </div>
    </section>
  );
}
