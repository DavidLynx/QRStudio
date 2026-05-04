import type { QRCreation } from "@/types/history";
import { formatDateLabel } from "@/lib/utils/date";
import { Button } from "@/components/ui";
import { useLanguage } from "@/hooks/useLanguage";

type CreationCardProps = {
  creation: QRCreation;
  onDelete: (id: string) => void;
  onDuplicate: (creation: QRCreation) => void;
  onLoad: (creation: QRCreation) => void;
};

function truncateValue(value: string) {
  return value.length > 88 ? `${value.slice(0, 88)}...` : value;
}

export function CreationCard({
  creation,
  onDelete,
  onDuplicate,
  onLoad,
}: CreationCardProps) {
  const { t } = useLanguage();
  const { config } = creation;

  return (
    <article className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition duration-300 hover:-translate-y-0.5 hover:border-sky-200 hover:shadow-lg hover:shadow-sky-500/10">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <h3 className="truncate font-medium text-ink">{creation.name}</h3>
          <p className="mt-1 text-xs text-slate-500">
            {t.history.created} {formatDateLabel(creation.createdAt)}
          </p>
        </div>
        <span
          aria-hidden="true"
          className="h-5 w-5 shrink-0 rounded-full border border-slate-200"
          style={{ backgroundColor: config.qrColor }}
        />
      </div>
      <p className="mt-3 line-clamp-2 break-words text-sm leading-6 text-slate-600">
        {truncateValue(config.value)}
      </p>
      <dl className="mt-4 grid grid-cols-3 gap-2 text-xs text-slate-500">
        <div className="rounded-lg bg-slate-50 p-2">
          <dt>{t.common.size}</dt>
          <dd className="font-medium text-slate-700">{config.size}px</dd>
        </div>
        <div className="rounded-lg bg-slate-50 p-2">
          <dt>{t.common.margin}</dt>
          <dd className="font-medium text-slate-700">{config.margin}</dd>
        </div>
        <div className="rounded-lg bg-slate-50 p-2">
          <dt>{t.common.error}</dt>
          <dd className="font-medium text-slate-700">{config.errorCorrectionLevel}</dd>
        </div>
      </dl>
      <div className="mt-4 grid gap-2 sm:grid-cols-3">
        <Button onClick={() => onLoad(creation)} type="button" variant="secondary">
          {t.history.load}
        </Button>
        <Button onClick={() => onDuplicate(creation)} type="button" variant="ghost">
          {t.history.duplicate}
        </Button>
        <Button onClick={() => onDelete(creation.id)} type="button" variant="ghost">
          {t.history.delete}
        </Button>
      </div>
    </article>
  );
}
