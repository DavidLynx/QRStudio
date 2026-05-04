"use client";

import { forwardRef, useEffect, useRef } from "react";
import { Badge } from "@/components/ui";
import { useLanguage } from "@/hooks/useLanguage";
import { createQRCodeStyling } from "@/lib/qr/qrStyling";
import type { QRConfig } from "@/types/qr";

type QRPreviewProps = {
  config: QRConfig;
  hasValue: boolean;
};

export const QRPreview = forwardRef<HTMLDivElement, QRPreviewProps>(function QRPreview(
  { config, hasValue },
  ref,
) {
  const { t } = useLanguage();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const backgroundColor = config.transparentBackground
    ? "transparent"
    : config.backgroundColor;

  useEffect(() => {
    let isMounted = true;

    async function renderQR() {
      if (!hasValue || !containerRef.current) {
        return;
      }

      const qrCode = await createQRCodeStyling(config);

      if (!isMounted || !containerRef.current) {
        return;
      }

      containerRef.current.innerHTML = "";
      qrCode.append(containerRef.current);
    }

    renderQR();

    return () => {
      isMounted = false;
    };
  }, [config, hasValue]);

  function setRefs(node: HTMLDivElement | null) {
    containerRef.current = node;

    if (typeof ref === "function") {
      ref(node);
    } else if (ref) {
      ref.current = node;
    }
  }

  return (
    <div className="rounded-xl border border-sky-100 bg-white p-4 shadow-lg shadow-sky-500/10 sm:p-5">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-ink">{t.qr.previewTitle}</p>
          <p className="text-xs text-slate-500">
            {hasValue ? t.qr.noRedirects : t.qr.previewEmptyHelp}
          </p>
        </div>
        {hasValue ? <Badge>{t.qr.staticQr}</Badge> : null}
      </div>
      <div className="grid aspect-square w-full place-items-center rounded-xl border border-dashed border-sky-200 bg-[linear-gradient(45deg,#e0f2fe_25%,transparent_25%),linear-gradient(-45deg,#e0f2fe_25%,transparent_25%),linear-gradient(45deg,transparent_75%,#e0f2fe_75%),linear-gradient(-45deg,transparent_75%,#e0f2fe_75%)] bg-[length:18px_18px] bg-[position:0_0,0_9px,9px_-9px,-9px_0px] p-4 text-center text-sm text-slate-500 sm:p-6">
        {hasValue ? (
          <div
            className="grid max-h-full max-w-full place-items-center rounded-xl p-4 shadow-2xl shadow-slate-950/10 ring-1 ring-slate-200/80"
            style={{ backgroundColor }}
          >
            <div
              aria-label={config.name || "QR Studio static QR code"}
              className="[&_canvas]:h-auto [&_canvas]:max-w-full [&_canvas]:rounded-md [&_canvas]:align-middle [&_svg]:h-auto [&_svg]:max-w-full [&_svg]:rounded-md [&_svg]:align-middle"
              ref={setRefs}
              role="img"
            />
          </div>
        ) : (
          <div className="grid max-w-64 place-items-center gap-3 text-balance leading-6">
            <span className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-sky-100 to-emerald-100 text-lg font-black text-sky-700">
              QR
            </span>
            <span>{t.qr.previewEmpty}</span>
          </div>
        )}
      </div>
    </div>
  );
});
