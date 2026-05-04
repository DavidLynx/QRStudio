"use client";

import { Card } from "@/components/ui";
import { faqItems } from "@/data/faq";
import { useLanguage } from "@/hooks/useLanguage";

export function FAQSection() {
  const { language, t } = useLanguage();

  return (
    <section className="py-10 sm:py-14">
      <div className="max-w-2xl">
        <h2 className="text-2xl font-semibold tracking-tight text-ink">
          {t.landing.faqTitle}
        </h2>
        <p className="mt-3 text-sm leading-6 text-slate-600">
          {t.landing.faqDescription}
        </p>
      </div>
      <div className="mt-6 grid gap-3">
        {faqItems[language].map((item, index) => (
          <Card className="p-0 shadow-sm hover:-translate-y-0.5" key={item.id}>
            <details className="group">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-4 rounded-xl p-4 text-sm font-semibold text-ink transition hover:bg-sky-50/70 marker:hidden sm:p-5">
                <span>
                  <span className="mr-3 text-xs font-semibold text-accent">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {item.question}
                </span>
                <span className="rounded-md bg-slate-100 px-2 py-1 text-xs text-slate-500 transition group-open:bg-gradient-to-r group-open:from-sky-400 group-open:to-emerald-300 group-open:text-slate-950">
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
