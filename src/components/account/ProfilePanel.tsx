"use client";

import { Button } from "@/components/ui";
import { useLanguage } from "@/hooks/useLanguage";
import { formatDateLabel } from "@/lib/utils/date";
import type { LocalProfile } from "@/types/user";

type ProfilePanelProps = {
  onClose: () => void;
  onSignOut: () => void;
  profile: LocalProfile;
};

export function ProfilePanel({ onClose, onSignOut, profile }: ProfilePanelProps) {
  const { t } = useLanguage();

  return (
    <aside className="absolute right-0 top-12 z-40 w-80 rounded-2xl border border-slate-200 bg-white/95 p-4 shadow-glow backdrop-blur-xl">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-ink">{profile.name}</p>
          <p className="mt-1 inline-flex rounded-full border border-teal-100 bg-teal-50 px-2 py-1 text-xs font-semibold text-teal-700">
            {t.account.localProfile}
          </p>
        </div>
        <button
          aria-label={t.account.closeProfile}
          className="rounded-md px-2 py-1 text-sm text-slate-500 transition hover:bg-slate-50 hover:text-ink"
          onClick={onClose}
          type="button"
        >
          x
        </button>
      </div>
      <p className="mt-3 text-xs leading-5 text-slate-500">
        {t.account.created} {formatDateLabel(profile.createdAt)}
      </p>
      <p className="mt-3 rounded-lg bg-slate-50 p-3 text-xs leading-5 text-slate-600">
        {t.account.localNoSync}
      </p>
      <Button className="mt-4 h-10 w-full" onClick={onSignOut} type="button" variant="ghost">
        {t.account.signOut}
      </Button>
    </aside>
  );
}
