"use client";

import { Card } from "@/components/ui";
import { faqItems } from "@/data/faq";
import { useLanguage } from "@/hooks/useLanguage";

export function CompactFAQ() {
  const { language, t } = useLanguage();
  const items = faqItems[language].slice(0, 5);

  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6" id="faq">
      <div className="max-w-2xl">
        <h2 className="text-2xl font-semibold tracking-tight text-ink">
          {t.landing.compactFaqTitle}
        </h2>
        <p className="mt-3 text-sm leading-7 text-slate-600">
          {t.landing.faqDescription}
        </p>
      </div>
      <div className="mt-6 grid gap-3">
        {items.map((item, index) => (
          <Card className="p-0 shadow-sm" key={item.id}>
            <details className="group">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-4 rounded-xl p-4 text-sm font-semibold text-ink transition hover:bg-blue-50/70 marker:hidden sm:p-5">
                <span>
                  <span className="mr-3 text-xs font-semibold text-accent">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {item.question}
                </span>
                <span className="rounded-md bg-slate-100 px-2 py-1 text-xs text-slate-500 transition group-open:bg-blue-600 group-open:text-white">
                  +
                </span>
              </summary>
              <p className="border-t border-slate-100 px-4 pb-5 pt-4 text-sm leading-7 text-slate-600 sm:px-5">
                {item.answer}
              </p>
            </details>
          </Card>
        ))}
      </div>
    </section>
  );
}
