import { Select } from "@/components/ui";
import { useLanguage } from "@/hooks/useLanguage";
import type { QRConfig, QRCornerDotStyle, QRCornerSquareStyle } from "@/types/qr";

type QRCornerStylePickerProps = {
  config: QRConfig;
  onChange: (partialConfig: Partial<QRConfig>) => void;
};

const cornerSquareStyles: QRCornerSquareStyle[] = ["square", "dot", "extra-rounded"];
const cornerDotStyles: QRCornerDotStyle[] = ["square", "dot"];

export function QRCornerStylePicker({ config, onChange }: QRCornerStylePickerProps) {
  const { t } = useLanguage();

  return (
    <div className="grid gap-4 md:grid-cols-2">
      <Select
        label={t.qr.cornerSquareStyle}
        onChange={(cornerSquareStyle) =>
          onChange({ cornerSquareStyle: cornerSquareStyle as QRCornerSquareStyle })
        }
        options={cornerSquareStyles}
        value={config.cornerSquareStyle}
      />
      <Select
        label={t.qr.cornerDotStyle}
        onChange={(cornerDotStyle) =>
          onChange({ cornerDotStyle: cornerDotStyle as QRCornerDotStyle })
        }
        options={cornerDotStyles}
        value={config.cornerDotStyle}
      />
      <label className="grid gap-2 text-sm font-medium text-slate-700">
        {t.qr.cornerSquareColor}
        <input
          className="h-11 w-full rounded-lg border border-slate-200 bg-white p-1"
          onChange={(event) => onChange({ cornerSquareColor: event.target.value })}
          type="color"
          value={config.cornerSquareColor ?? config.qrColor}
        />
      </label>
      <label className="grid gap-2 text-sm font-medium text-slate-700">
        {t.qr.cornerDotColor}
        <input
          className="h-11 w-full rounded-lg border border-slate-200 bg-white p-1"
          onChange={(event) => onChange({ cornerDotColor: event.target.value })}
          type="color"
          value={config.cornerDotColor ?? config.qrColor}
        />
      </label>
    </div>
  );
}
