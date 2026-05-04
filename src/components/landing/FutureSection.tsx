"use client";

import { Card } from "@/components/ui";
import { useLanguage } from "@/hooks/useLanguage";

export function FutureSection() {
  const { t } = useLanguage();

  return (
    <section className="py-10 sm:py-14">
      <div className="grid gap-6 lg:grid-cols-[0.75fr_1fr]">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-ink">
            {t.landing.futureTitle}
          </h2>
          <p className="mt-3 text-sm leading-7 text-slate-600">
            {t.landing.futureDescription}
          </p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {t.landing.futureItems.map((item) => (
            <Card className="p-4 text-sm font-medium leading-6 text-slate-700 hover:-translate-y-0.5" key={item}>
              {item}
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
