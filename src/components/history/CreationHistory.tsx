import { EmptyHistory } from "./EmptyHistory";
import { CreationCard } from "./CreationCard";
import { Button, Card } from "@/components/ui";
import { useLanguage } from "@/hooks/useLanguage";
import type { QRCreationRecord } from "@/types/history";

type CreationHistoryProps = {
  feedback?: string | null;
  onClearAll: () => void;
  onDelete: (id: string) => void;
  onDuplicate: (creation: QRCreationRecord) => void;
  onLoad: (creation: QRCreationRecord) => void;
  records: QRCreationRecord[];
};

export function CreationHistory({
  feedback,
  onClearAll,
  onDelete,
  onDuplicate,
  onLoad,
  records,
}: CreationHistoryProps) {
  const { t } = useLanguage();
  const hasRecords = records.length > 0;

  return (
    <section className="mx-auto w-full max-w-7xl px-4 pb-12 sm:px-6">
      <Card className="space-y-5 p-5 sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
              {t.history.localBrowserHistory}
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink">
              {t.history.title}
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">{t.history.subtitle}</p>
          </div>
          <Button disabled={!hasRecords} onClick={onClearAll} type="button" variant="ghost">
            {t.history.clear}
          </Button>
        </div>

        <p className="rounded-lg border border-sky-100 bg-sky-50/80 p-3 text-xs leading-5 text-slate-600">
          {t.history.notice}
        </p>

        {feedback ? (
          <p className="rounded-lg border border-teal-100 bg-teal-50 px-3 py-2 text-sm font-medium text-teal-900">
            {feedback}
          </p>
        ) : null}

        {hasRecords ? (
          <div className="grid gap-4 lg:grid-cols-2">
            {records.map((creation) => (
              <CreationCard
                creation={creation}
                key={creation.id}
                onDelete={onDelete}
                onDuplicate={onDuplicate}
                onLoad={onLoad}
              />
            ))}
          </div>
        ) : (
          <EmptyHistory />
        )}
      </Card>
    </section>
  );
}
