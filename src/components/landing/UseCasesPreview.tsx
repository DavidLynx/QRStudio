"use client";

import { useCases } from "@/data/useCases";
import { useLanguage } from "@/hooks/useLanguage";

export function UseCasesPreview() {
  const { language, t } = useLanguage();

  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6">
      <div className="rounded-[1.5rem] border border-slate-200 bg-white/80 p-5 shadow-soft sm:p-6">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-semibold tracking-tight text-ink">
            {t.landing.useCasesTitle}
          </h2>
          <p className="mt-3 text-sm leading-7 text-slate-600">
            {t.landing.useCasesDescription}
          </p>
        </div>
        <div className="mt-6 flex flex-wrap gap-2">
          {useCases[language].map((useCase) => (
            <span
              className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:-translate-y-0.5 hover:border-blue-200 hover:bg-blue-50"
              key={useCase}
            >
              {useCase}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
