"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AccountButton } from "@/components/account/AccountButton";
import { useLanguage } from "@/hooks/useLanguage";
import { LanguageToggle } from "./LanguageToggle";

export function Header() {
  const { t } = useLanguage();
  const pathname = usePathname();
  const isGenerator = pathname === "/generator";

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/82 shadow-sm shadow-slate-950/5 backdrop-blur-2xl">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
        <div className="flex min-w-0 items-center gap-3">
          <Link className="flex min-w-0 items-center gap-3" href="/">
            <Image
              alt="QR Studio"
              className="hidden h-9 w-auto sm:block"
              height={36}
              src="/brand/qr-studio-full.svg"
              width={180}
            />
            <Image
              alt="QR Studio"
              className="h-10 w-10 rounded-xl shadow-sm sm:hidden"
              height={40}
              src="/brand/qr-studio-mark.svg"
              width={40}
            />
            <div className="min-w-0 sm:hidden">
              <p className="truncate text-sm font-semibold tracking-tight text-ink">
                {t.common.appName}
              </p>
              <p className="truncate text-xs text-slate-600">{t.header.subtitle}</p>
            </div>
          </Link>
          <nav
            aria-label="Primary"
            className="ml-2 hidden items-center gap-1 text-sm font-semibold text-slate-600 lg:flex"
          >
            <Link
              className="rounded-lg px-3 py-2 transition hover:bg-slate-100 hover:text-ink"
              href={isGenerator ? "/" : "/generator"}
            >
              {isGenerator ? t.header.home : t.header.generator}
            </Link>
            <Link
              className="rounded-lg px-3 py-2 transition hover:bg-slate-100 hover:text-ink"
              href="/#how-it-works"
            >
              {t.header.howItWorks}
            </Link>
            <Link className="rounded-lg px-3 py-2 transition hover:bg-slate-100 hover:text-ink" href="/#faq">
              FAQ
            </Link>
            <Link
              className="rounded-lg px-3 py-2 transition hover:bg-slate-100 hover:text-ink"
              href="/#david-links"
            >
              {t.header.davidLinks}
            </Link>
          </nav>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <Link
            className="hidden h-10 items-center justify-center rounded-lg bg-gradient-to-r from-blue-600 to-violet px-4 text-sm font-semibold text-white shadow-lg shadow-blue-600/15 transition hover:brightness-105 md:inline-flex"
            href={isGenerator ? "/" : "/generator"}
          >
            {isGenerator ? t.header.home : t.header.generator}
          </Link>
          <LanguageToggle />
          <AccountButton />
        </div>
      </div>
    </header>
  );
}
