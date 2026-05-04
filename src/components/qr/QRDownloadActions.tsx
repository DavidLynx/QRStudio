"use client";

import { useState } from "react";
import { Button } from "@/components/ui";
import { useLanguage } from "@/hooks/useLanguage";

type QRDownloadActionsProps = {
  canDownload: boolean;
  onDownloadPng: () => Promise<boolean>;
  onReset: () => void;
};

export function QRDownloadActions({
  canDownload,
  onDownloadPng,
  onReset,
}: QRDownloadActionsProps) {
  const { t } = useLanguage();
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [isDownloading, setIsDownloading] = useState(false);

  async function handleDownloadPng() {
    if (!canDownload || isDownloading) {
      return;
    }

    setIsDownloading(true);
    setStatus("idle");

    try {
      const didDownload = await onDownloadPng();
      setStatus(didDownload ? "success" : "error");
    } catch {
      setStatus("error");
    } finally {
      setIsDownloading(false);
    }
  }

  return (
    <div className="space-y-3">
      <div className="grid gap-3 sm:grid-cols-3">
        <Button
          aria-label="Download QR code as PNG"
          className="h-11 sm:col-span-2"
          disabled={!canDownload || isDownloading}
          onClick={handleDownloadPng}
          type="button"
        >
          {isDownloading ? t.qr.preparingPng : t.qr.downloadPng}
        </Button>
        <Button
          aria-label="SVG export is coming soon"
          className="h-11"
          disabled
          type="button"
          variant="secondary"
        >
          {t.qr.svgSoon}
        </Button>
      </div>
      <Button className="h-11 w-full" onClick={onReset} type="button" variant="ghost">
        {t.common.reset}
      </Button>
      <p className="min-h-5 text-xs text-slate-500" role="status">
        {status === "success" ? t.qr.pngDownloaded : null}
        {status === "error" ? t.qr.downloadError : null}
      </p>
    </div>
  );
}
