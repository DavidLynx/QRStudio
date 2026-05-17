"use client";

import Link from "next/link";
import { useLanguage } from "@/hooks/useLanguage";

export function LandingCTA() {
  const { t } = useLanguage();

  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6">
      <div className="overflow-hidden rounded-[1.75rem] border border-blue-200/70 bg-gradient-to-br from-blue-600 via-cyan-600 to-violet p-6 text-white shadow-glow sm:p-8">
        <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              {t.landing.landingCtaTitle}
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-blue-50">
              {t.landing.landingCtaDescription}
            </p>
          </div>
          <Link
            className="inline-flex h-12 items-center justify-center rounded-xl bg-white px-6 text-base font-semibold text-blue-700 shadow-lg shadow-slate-950/10 transition hover:-translate-y-0.5 hover:bg-blue-50"
            href="/generator"
          >
            {t.landing.heroPrimaryCta}
          </Link>
        </div>
      </div>
    </section>
  );
}
