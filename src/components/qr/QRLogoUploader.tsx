import type { ChangeEvent } from "react";
import { Button, Toggle } from "@/components/ui";
import { useLanguage } from "@/hooks/useLanguage";
import type { QRConfig } from "@/types/qr";

type QRLogoUploaderProps = {
  config: QRConfig;
  onChange: (partialConfig: Partial<QRConfig>) => void;
};

const MAX_LOGO_SIZE_BYTES = 2 * 1024 * 1024;
const SUPPORTED_LOGO_TYPES = [
  "image/png",
  "image/jpeg",
  "image/jpg",
  "image/webp",
  "image/svg+xml",
];

export function QRLogoUploader({ config, onChange }: QRLogoUploaderProps) {
  const { t } = useLanguage();

  function handleLogoChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = "";

    if (!file) {
      return;
    }

    if (!SUPPORTED_LOGO_TYPES.includes(file.type)) {
      window.alert(t.qr.logoUnsupported);
      return;
    }

    if (file.size > MAX_LOGO_SIZE_BYTES) {
      window.alert(t.qr.logoTooLarge);
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      onChange({
        logo: typeof reader.result === "string" ? reader.result : null,
        errorCorrectionLevel: "H",
      });
    };
    reader.readAsDataURL(file);
  }

  return (
    <div className="space-y-4 rounded-lg border border-slate-200 bg-white p-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-ink">{t.qr.logoGroup}</p>
          <p className="mt-1 text-xs leading-5 text-slate-500">
            {t.qr.logoBrowserOnly} {t.qr.logoScanAdvice}
          </p>
        </div>
        {config.logo ? (
          <span
            aria-hidden="true"
            className="h-12 w-12 rounded-lg border border-slate-200 bg-contain bg-center bg-no-repeat p-1"
            style={{ backgroundImage: `url(${config.logo})` }}
          />
        ) : null}
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <label className="inline-flex h-11 cursor-pointer items-center justify-center rounded-lg bg-ink px-4 text-sm font-medium text-white transition hover:bg-slate-800">
          {t.qr.uploadLogo}
          <input
            accept={SUPPORTED_LOGO_TYPES.join(",")}
            className="sr-only"
            onChange={handleLogoChange}
            type="file"
          />
        </label>
        <Button
          disabled={!config.logo}
          onClick={() => onChange({ logo: null })}
          type="button"
          variant="secondary"
        >
          {t.qr.removeLogo}
        </Button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-medium text-slate-700">
          {t.qr.logoSize}
          <input
            max={0.32}
            min={0.12}
            onChange={(event) => onChange({ logoSize: Number(event.target.value) })}
            step={0.01}
            type="range"
            value={config.logoSize ?? 0.22}
          />
        </label>
        <label className="grid gap-2 text-sm font-medium text-slate-700">
          {t.qr.logoMargin}
          <input
            max={16}
            min={0}
            onChange={(event) => onChange({ logoMargin: Number(event.target.value) })}
            type="range"
            value={config.logoMargin ?? 6}
          />
        </label>
      </div>

      <Toggle
        checked={config.hideBackgroundDots ?? true}
        label={t.qr.hideBackgroundDots}
        onChange={(hideBackgroundDots) => onChange({ hideBackgroundDots })}
      />
    </div>
  );
}
