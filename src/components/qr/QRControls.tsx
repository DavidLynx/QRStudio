import { Input } from "@/components/ui";
import { useLanguage } from "@/hooks/useLanguage";
import type { QRConfig } from "@/types/qr";

type QRControlsProps = {
  config: QRConfig;
  onChange: (partialConfig: Partial<QRConfig>) => void;
};

export function QRControls({ config, onChange }: QRControlsProps) {
  const { t } = useLanguage();

  return (
    <div className="grid gap-4">
      <Input
        label={t.qr.creationName}
        onChange={(event) => onChange({ name: event.target.value })}
        placeholder={t.qr.creationNamePlaceholder}
        value={config.name}
      />
      <Input
        label={t.qr.valueLabel}
        onChange={(event) => onChange({ value: event.target.value })}
        placeholder={t.qr.valuePlaceholder}
        value={config.value}
      />
    </div>
  );
}
