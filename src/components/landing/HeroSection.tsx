"use client";

import { Badge, Card } from "@/components/ui";
import { useLanguage } from "@/hooks/useLanguage";

export function HeroSection() {
  const { t } = useLanguage();

  return (
    <section className="py-12 sm:py-16">
      <div className="grid gap-6 lg:grid-cols-[0.95fr_0.65fr] lg:items-stretch">
        <div className="py-4">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
            {t.landing.eyebrow}
          </p>
          <h2 className="mt-3 max-w-3xl text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            {t.landing.headline}
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-600">
            {t.landing.description}
          </p>
        </div>
        <Card className="grid content-between gap-6 overflow-hidden p-5">
          <div className="flex flex-wrap gap-2">
            <Badge>{t.qr.staticQr}</Badge>
            <Badge>{t.qr.noRedirects}</Badge>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {["PNG", "ES/EN", "Local"].map((item) => (
              <div
                className="rounded-lg bg-gradient-to-br from-slate-50 to-sky-50 p-3 text-center text-sm font-semibold text-slate-900 ring-1 ring-slate-200"
                key={item}
              >
                {item}
              </div>
            ))}
          </div>
        </Card>
      </div>
    </section>
  );
}
