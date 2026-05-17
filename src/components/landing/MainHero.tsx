"use client";

import Link from "next/link";
import Image from "next/image";
import { Badge } from "@/components/ui";
import { useLanguage } from "@/hooks/useLanguage";
import { ProductPreview } from "./ProductPreview";

export function MainHero() {
  const { t } = useLanguage();

  return (
    <section className="mx-auto grid w-full max-w-7xl gap-8 px-4 pb-14 pt-10 sm:px-6 sm:pt-14 lg:grid-cols-[1fr_0.82fr] lg:items-center">
      <div className="max-w-3xl">
        <div className="mb-6 flex flex-wrap gap-2">
          {t.landing.heroBadges.map((badge) => (
            <Badge key={badge}>{badge}</Badge>
          ))}
        </div>
        <Image
          alt="QR Studio"
          className="mb-7 h-auto w-44 sm:w-56 lg:w-64 xl:w-72"
          height={72}
          src="/brand/qr-studio-full.svg"
          priority
          width={288}
        />
        <h1 className="text-balance text-4xl font-semibold tracking-tight text-ink sm:text-5xl lg:text-6xl">
          {t.qr.headline}
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
          {t.qr.intro}
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link
            className="inline-flex h-12 items-center justify-center rounded-lg bg-gradient-to-r from-blue-600 via-cyan-600 to-violet px-6 text-base font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-0.5 hover:brightness-105"
            href="/generator"
          >
            {t.landing.heroPrimaryCta}
          </Link>
          <Link
            className="inline-flex h-12 items-center justify-center rounded-lg bg-white px-6 text-base font-semibold text-ink ring-1 ring-slate-200 transition hover:-translate-y-0.5 hover:bg-sky-50 hover:ring-sky-200"
            href="#how-it-works"
          >
            {t.landing.heroSecondaryCta}
          </Link>
        </div>
      </div>
      <ProductPreview />
    </section>
  );
}
