"use client";

import { useLanguage } from "@/hooks/useLanguage";

export function GeneratorIntro() {
  const { t } = useLanguage();

  return (
    <section className="mx-auto w-full max-w-7xl px-4 pb-2 pt-8 sm:px-6 sm:pt-10">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
        {t.qr.staticQr}
      </p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
        {t.landing.generatorTitle}
      </h1>
      <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
        {t.landing.generatorDescription}
      </p>
    </section>
  );
}
