"use client";

import { Card } from "@/components/ui";
import { portfolioHighlights } from "@/data/portfolioHighlights";
import { useLanguage } from "@/hooks/useLanguage";

export function PortfolioNoteSection() {
  const { language, t } = useLanguage();

  return (
    <section className="pb-14 pt-8">
      <Card className="border-teal-100 bg-gradient-to-br from-teal-50/90 to-sky-50/90 p-5 sm:p-6">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-700">
          QR Studio
        </p>
        <h2 className="mt-3 text-2xl font-semibold tracking-tight text-ink">
          {t.landing.portfolioTitle}
        </h2>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-teal-950">
          {t.landing.portfolioDescription}
        </p>
        <div className="mt-5 grid gap-2 md:grid-cols-2">
          {portfolioHighlights[language].map((highlight) => (
            <div
              className="rounded-lg border border-teal-100 bg-white/70 px-3 py-2 text-sm leading-6 text-teal-950"
              key={highlight}
            >
              {highlight}
            </div>
          ))}
        </div>
      </Card>
    </section>
  );
}
