import { colorPresets } from "@/data/colorPresets";
import { useLanguage } from "@/hooks/useLanguage";
import type { ErrorCorrectionLevel, QRConfig } from "@/types/qr";
import { Select, Toggle } from "@/components/ui";
import { QRCornerStylePicker } from "./QRCornerStylePicker";
import { QRDotStylePicker } from "./QRDotStylePicker";
import { QRLogoUploader } from "./QRLogoUploader";

type QRStylePanelProps = {
  config: QRConfig;
  onChange: (partialConfig: Partial<QRConfig>) => void;
};

const errorLevels: ErrorCorrectionLevel[] = ["L", "M", "Q", "H"];

function hexToRgb(hexColor: string) {
  const normalizedColor = hexColor.replace("#", "");

  if (normalizedColor.length !== 6) {
    return null;
  }

  return {
    r: Number.parseInt(normalizedColor.slice(0, 2), 16),
    g: Number.parseInt(normalizedColor.slice(2, 4), 16),
    b: Number.parseInt(normalizedColor.slice(4, 6), 16),
  };
}

function getRelativeLuminance(hexColor: string) {
  const rgb = hexToRgb(hexColor);

  if (!rgb) {
    return 0;
  }

  const channelValues = [rgb.r, rgb.g, rgb.b].map((channel) => {
    const normalizedChannel = channel / 255;
    return normalizedChannel <= 0.03928
      ? normalizedChannel / 12.92
      : ((normalizedChannel + 0.055) / 1.055) ** 2.4;
  });

  return channelValues[0] * 0.2126 + channelValues[1] * 0.7152 + channelValues[2] * 0.0722;
}

function hasLowContrast(config: QRConfig) {
  if (config.transparentBackground) {
    return false;
  }

  const qrLuminance = getRelativeLuminance(config.qrColor);
  const backgroundLuminance = getRelativeLuminance(config.backgroundColor);
  const lighter = Math.max(qrLuminance, backgroundLuminance);
  const darker = Math.min(qrLuminance, backgroundLuminance);

  return (lighter + 0.05) / (darker + 0.05) < 3;
}

export function QRStylePanel({ config, onChange }: QRStylePanelProps) {
  const { t } = useLanguage();
  const showLogoWarning = Boolean(config.logo && config.errorCorrectionLevel !== "H");
  const showScanWarning = Boolean(
    hasLowContrast(config) || (config.logo && (config.logoSize ?? 0.22) > 0.28),
  );

  return (
    <div className="space-y-5">
      <section className="space-y-4 rounded-lg border border-slate-200 bg-white p-4">
        <div>
          <p className="text-sm font-semibold text-ink">{t.qr.colorsGroup}</p>
          <p className="mt-1 text-xs text-slate-500">{t.qr.colorPresets}</p>
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            {colorPresets.map((preset) => (
              <button
                className="flex items-center justify-between rounded-lg border border-slate-200 bg-white px-3 py-3 text-left text-sm transition hover:border-accent hover:bg-slate-50"
                key={preset.id}
                onClick={() =>
                  onChange({
                    backgroundColor: preset.backgroundColor,
                    qrColor: preset.qrColor,
                    cornerSquareColor: preset.qrColor,
                    cornerDotColor: preset.qrColor,
                    transparentBackground: false,
                  })
                }
                type="button"
              >
                <span className="font-medium text-slate-700">{preset.name}</span>
                <span className="flex items-center gap-1">
                  <span
                    aria-hidden="true"
                    className="h-5 w-5 rounded-full border border-slate-200"
                    style={{ backgroundColor: preset.qrColor }}
                  />
                  <span
                    aria-hidden="true"
                    className="h-5 w-5 rounded-full border border-slate-200"
                    style={{ backgroundColor: preset.backgroundColor }}
                  />
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <label className="grid gap-2 text-sm font-medium text-slate-700">
            {t.qr.qrColor}
            <input
              className="h-11 w-full rounded-lg border border-slate-200 bg-white p-1"
              onChange={(event) =>
                onChange({
                  qrColor: event.target.value,
                  cornerSquareColor: event.target.value,
                  cornerDotColor: event.target.value,
                })
              }
              type="color"
              value={config.qrColor}
            />
          </label>
          <label className="grid gap-2 text-sm font-medium text-slate-700">
            {t.qr.backgroundColor}
            <input
              className="h-11 w-full rounded-lg border border-slate-200 bg-white p-1 disabled:opacity-40"
              disabled={config.transparentBackground}
              onChange={(event) => onChange({ backgroundColor: event.target.value })}
              type="color"
              value={config.backgroundColor}
            />
          </label>
        </div>

        <Toggle
          checked={config.transparentBackground}
          label={t.qr.transparentBackground}
          onChange={(transparentBackground) => onChange({ transparentBackground })}
        />
      </section>

      <section className="space-y-5 rounded-lg border border-slate-200 bg-white p-4">
        <p className="text-sm font-semibold text-ink">{t.qr.shapeGroup}</p>
        <QRDotStylePicker
          onChange={(dotStyle) => onChange({ dotStyle })}
          value={config.dotStyle}
        />
        <QRCornerStylePicker config={config} onChange={onChange} />
      </section>

      <QRLogoUploader config={config} onChange={onChange} />

      <section className="space-y-4 rounded-lg border border-slate-200 bg-white p-4">
        <p className="text-sm font-semibold text-ink">{t.qr.technicalGroup}</p>
        <div className="grid gap-4 md:grid-cols-3">
          <label className="grid gap-2 text-sm font-medium text-slate-700">
            {t.common.size}
            <input
              max={640}
              min={180}
              onChange={(event) => onChange({ size: Number(event.target.value) })}
              type="range"
              value={config.size}
            />
            <span className="text-xs text-slate-500">{config.size}px</span>
          </label>
          <label className="grid gap-2 text-sm font-medium text-slate-700">
            {t.common.margin}
            <input
              max={8}
              min={0}
              onChange={(event) => onChange({ margin: Number(event.target.value) })}
              type="range"
              value={config.margin}
            />
            <span className="text-xs text-slate-500">
              {config.margin} {t.qr.modules}
            </span>
          </label>
          <Select
            label={t.qr.errorCorrection}
            onChange={(errorCorrectionLevel) =>
              onChange({ errorCorrectionLevel: errorCorrectionLevel as ErrorCorrectionLevel })
            }
            options={errorLevels}
            value={config.errorCorrectionLevel}
          />
        </div>
      </section>

      {showLogoWarning || showScanWarning ? (
        <div className="rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-950">
          {showLogoWarning ? <p>{t.qr.logoCorrectionWarning}</p> : null}
          {showScanWarning ? <p>{t.qr.scanWarning}</p> : null}
        </div>
      ) : null}
    </div>
  );
}
