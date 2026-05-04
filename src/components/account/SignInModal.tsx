"use client";

import type { FormEvent } from "react";
import { useState } from "react";
import { Button, Input } from "@/components/ui";
import { useLanguage } from "@/hooks/useLanguage";

type SignInModalProps = {
  onClose: () => void;
  onSignIn: (name?: string) => boolean;
};

export function SignInModal({ onClose, onSignIn }: SignInModalProps) {
  const { t } = useLanguage();
  const [name, setName] = useState("");
  const [status, setStatus] = useState<"idle" | "error">("idle");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const didSignIn = onSignIn(name);

    if (didSignIn) {
      onClose();
      return;
    }

    setStatus("error");
  }

  return (
    <div
      aria-modal="true"
      className="fixed inset-0 z-50 grid place-items-center bg-slate-900/35 px-4 backdrop-blur-xl"
      role="dialog"
    >
      <form
        className="w-full max-w-md space-y-5 rounded-2xl border border-slate-200 bg-white/95 p-5 shadow-glow"
        onSubmit={handleSubmit}
      >
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
            {t.account.localProfile}
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink">
            {t.account.createLocalProfile}
          </h2>
          <p className="mt-3 text-sm leading-6 text-slate-600">
            {t.account.alphaExplanation}
          </p>
        </div>

        <Input
          label={t.account.name}
          onChange={(event) => setName(event.target.value)}
          placeholder={t.account.guestCreator}
          value={name}
        />

        <Button className="h-11 w-full" disabled type="button" variant="secondary">
          {t.account.googleSoon}
        </Button>

        <div className="grid gap-3 sm:grid-cols-2">
          <Button className="h-11" type="submit">
            {t.account.createProfile}
          </Button>
          <Button className="h-11" onClick={onClose} type="button" variant="ghost">
            {t.common.cancel}
          </Button>
        </div>

        <p className="min-h-5 text-xs text-slate-500" role="status">
          {status === "error" ? t.account.createError : null}
        </p>
      </form>
    </div>
  );
}
