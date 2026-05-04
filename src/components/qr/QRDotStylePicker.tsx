import { useLanguage } from "@/hooks/useLanguage";
import type { QRDotStyle } from "@/types/qr";

type QRDotStylePickerProps = {
  value: QRDotStyle;
  onChange: (value: QRDotStyle) => void;
};

const dotStyles: QRDotStyle[] = [
  "square",
  "dots",
  "rounded",
  "extra-rounded",
  "classy",
  "classy-rounded",
];

export function QRDotStylePicker({ value, onChange }: QRDotStylePickerProps) {
  const { t } = useLanguage();

  return (
    <div>
      <p className="text-sm font-semibold text-ink">{t.qr.dotStyle}</p>
      <div className="mt-3 grid gap-2 sm:grid-cols-3">
        {dotStyles.map((style) => (
          <button
            className="rounded-lg border border-slate-200 bg-white p-3 text-left text-xs font-medium text-slate-600 transition hover:border-accent data-[active=true]:border-ink data-[active=true]:bg-slate-50 data-[active=true]:text-ink"
            data-active={value === style}
            key={style}
            onClick={() => onChange(style)}
            type="button"
          >
            <span className="mb-3 grid grid-cols-3 gap-1">
              {Array.from({ length: 9 }).map((_, index) => (
                <span
                  aria-hidden="true"
                  className={
                    style.includes("dot")
                      ? "h-2 w-2 rounded-full bg-current"
                      : style.includes("rounded")
                        ? "h-2 w-2 rounded-sm bg-current"
                        : "h-2 w-2 bg-current"
                  }
                  key={index}
                />
              ))}
            </span>
            {style}
          </button>
        ))}
      </div>
    </div>
  );
}
