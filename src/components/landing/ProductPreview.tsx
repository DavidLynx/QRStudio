"use client";

import Link from "next/link";
import Image from "next/image";
import { Badge } from "@/components/ui";
import { useLanguage } from "@/hooks/useLanguage";

export function ProductPreview() {
  const { t } = useLanguage();

  return (
    <div className="relative">
      <div className="absolute -inset-6 -z-10 rounded-[2rem] bg-gradient-to-br from-blue-500/12 via-violet/10 to-cyan-500/10 blur-2xl" />
      <div className="rounded-[1.5rem] border border-slate-200 bg-white/92 p-4 shadow-glow backdrop-blur-xl sm:p-5">
        <div className="mb-4 flex items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-ink">{t.landing.previewTitle}</p>
            <p className="mt-1 text-xs text-slate-500">{t.qr.noRedirects}</p>
          </div>
          <Badge>{t.qr.staticQr}</Badge>
        </div>
        <div className="grid gap-4 rounded-2xl border border-slate-200 bg-slate-50/80 p-4">
          <label className="grid gap-2 text-xs font-semibold text-slate-600">
            {t.landing.previewInputLabel}
            <span className="rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm text-slate-700 shadow-sm">
              {t.landing.previewInputValue}
            </span>
          </label>
          <div className="grid gap-4 sm:grid-cols-[0.86fr_1fr] sm:items-center">
            <div className="grid aspect-square place-items-center rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
              <Image
                alt="Código QR de ejemplo para https://tu-proyecto.com"
                className="h-auto w-full max-w-56 rounded-xl"
                height={320}
                src="/qr-studio-code.png"
                width={320}
              />
            </div>
            <div className="space-y-3">
              <div className="flex gap-2">
                {["#0F172A", "#2563EB", "#7C3AED"].map((color) => (
                  <span
                    aria-hidden="true"
                    className="h-8 w-8 rounded-full border border-slate-200 shadow-sm"
                    key={color}
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
              <div className="grid gap-2">
                <div className="h-2 rounded-full bg-slate-200">
                  <div className="h-2 w-2/3 rounded-full bg-gradient-to-r from-blue-600 to-violet" />
                </div>
                <div className="h-2 rounded-full bg-slate-200">
                  <div className="h-2 w-1/2 rounded-full bg-gradient-to-r from-cyan-600 to-blue-600" />
                </div>
              </div>
              <Link
                className="inline-flex w-full items-center justify-center rounded-xl bg-gradient-to-r from-blue-600 via-cyan-600 to-violet px-4 py-3 text-center text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-0.5 hover:brightness-105"
                href="/generator"
              >
                {t.landing.previewDownload}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
