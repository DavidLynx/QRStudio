"use client";

import { Card } from "@/components/ui";
import { davidLinksProjects } from "@/data/davidLinksProjects";
import { useLanguage } from "@/hooks/useLanguage";

export function DavidLinksSection() {
  const { language, t } = useLanguage();

  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6" id="david-links">
      <div className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
          DavidLynx
        </p>
        <h2 className="mt-3 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
          {t.landing.davidLinksTitle}
        </h2>
        <p className="mt-3 text-sm leading-7 text-slate-600">
          {t.landing.davidLinksDescription}
        </p>
      </div>
      <div className="mt-7 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {davidLinksProjects.map((project) => {
          const description = language === "es" ? project.descriptionEs : project.descriptionEn;
          return (
            <Card className="flex flex-col p-5" key={project.name}>
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-base font-semibold text-ink">{project.name}</h3>
                <span className="rounded-full border border-violet/20 bg-violet/10 px-2.5 py-1 text-xs font-semibold text-violet">
                  {project.status}
                </span>
              </div>
              <p className="mt-3 flex-1 text-sm leading-6 text-slate-600">{description}</p>
              <a
                className="mt-5 inline-flex h-10 items-center justify-center rounded-lg border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-700 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
                href={project.url}
                rel="noreferrer"
                target="_blank"
              >
                {t.common.openProject}
              </a>
            </Card>
          );
        })}
      </div>
    </section>
  );
}
