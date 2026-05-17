"use client";

import { useEffect, useRef, useState } from "react";
import { CreationHistory } from "@/components/history";
import {
  QRControls,
  QRDownloadActions,
  QRPreview,
  StaticQRNotice,
  QRStylePanel,
} from "@/components/qr";
import { Button, Card, Tabs } from "@/components/ui";
import { useAnonymousLimit } from "@/hooks/useAnonymousLimit";
import { useLanguage } from "@/hooks/useLanguage";
import { useLocalProfile } from "@/hooks/useLocalProfile";
import { useQRHistory } from "@/hooks/useQRHistory";
import { useQRCode } from "@/hooks/useQRCode";
import { downloadQRCodeAsPng } from "@/lib/qr/qrExport";
import { createId } from "@/lib/utils/id";
import type { QRCreationRecord } from "@/types/history";
import type { QRConfig } from "@/types/qr";

type QRWorkspaceProps = {
  showIntro?: boolean;
};

export function QRWorkspace({ showIntro = true }: QRWorkspaceProps) {
  const { t } = useLanguage();
  const {
    canDownload,
    canGenerate,
    config,
    isUrlLike,
    replaceConfig,
    resetConfig,
    updateConfig,
  } = useQRCode();
  const { clearAll, records, removeCreation, saveCreation } = useQRHistory();
  const { isSignedInLocally } = useLocalProfile();
  const {
    canCreate,
    limit,
    registerCreation,
    remaining,
    resetUsageIfSignedIn,
    used,
  } = useAnonymousLimit();
  const qrPreviewRef = useRef<HTMLDivElement | null>(null);
  const [saveStatus, setSaveStatus] = useState<"idle" | "success" | "error">("idle");
  const [historyFeedback, setHistoryFeedback] = useState<string | null>(null);
  const [limitFeedback, setLimitFeedback] = useState<string | null>(null);
  const canUseCreationAction = isSignedInLocally || canCreate;

  useEffect(() => {
    resetUsageIfSignedIn(isSignedInLocally);
  }, [isSignedInLocally, resetUsageIfSignedIn]);

  function checkAnonymousLimit() {
    if (isSignedInLocally || canCreate) {
      return true;
    }

    setLimitFeedback(t.qr.anonymousLimitReached);
    return false;
  }

  function handleSaveLocally() {
    if (!canGenerate || !checkAnonymousLimit()) {
      return;
    }

    const didSave = saveCreation(config);

    if (didSave && !isSignedInLocally) {
      registerCreation();
    }

    setSaveStatus(didSave ? "success" : "error");
    setHistoryFeedback(didSave ? t.qr.savedLocally : t.qr.saveError);
    setLimitFeedback(null);
  }

  function handleLoadCreation(creation: QRCreationRecord) {
    replaceConfig(creation.config);
    setHistoryFeedback(t.history.loaded);
  }

  function createDuplicateConfig(creation: QRCreationRecord): QRConfig {
    const timestamp = new Date().toISOString();
    const sourceName = creation.name || "Untitled QR";

    return {
      ...creation.config,
      id: createId("qr"),
      name: `${t.history.copyOf} ${sourceName}`,
      createdAt: timestamp,
      updatedAt: timestamp,
    };
  }

  function handleDuplicateCreation(creation: QRCreationRecord) {
    if (!checkAnonymousLimit()) {
      return;
    }

    const duplicateConfig = createDuplicateConfig(creation);
    const didSave = saveCreation(duplicateConfig);

    if (didSave) {
      replaceConfig(duplicateConfig);

      if (!isSignedInLocally) {
        registerCreation();
      }
    }

    setHistoryFeedback(didSave ? t.history.duplicated : t.history.couldNotDuplicate);
  }

  function handleDeleteCreation(id: string) {
    const shouldDelete = window.confirm(t.history.confirmDelete);

    if (!shouldDelete) {
      return;
    }

    const didDelete = removeCreation(id);
    setHistoryFeedback(didDelete ? t.history.deleted : t.history.couldNotDelete);
  }

  function handleClearHistory() {
    const shouldClear = window.confirm(t.history.confirmClear);

    if (!shouldClear) {
      return;
    }

    const didClear = clearAll();
    setHistoryFeedback(didClear ? t.history.cleared : t.history.couldNotClear);
  }

  async function handleDownloadPng() {
    if (!checkAnonymousLimit()) {
      return false;
    }

    const didDownload = await downloadQRCodeAsPng(config);

    if (didDownload && !isSignedInLocally) {
      registerCreation();
    }

    setLimitFeedback(null);
    return didDownload;
  }

  return (
    <>
      <section className="mx-auto grid w-full max-w-7xl gap-5 px-4 py-8 sm:px-6 sm:py-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(340px,0.75fr)] lg:gap-6">
        <Card className="space-y-6 p-5 sm:p-6">
          {showIntro ? (
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                {t.qr.eyebrow}
              </p>
              <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
                {t.qr.headline}
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">
                {t.qr.intro}
              </p>
            </div>
          ) : null}
          <Tabs items={[...t.qr.styleTabs]} />
          <div className="space-y-3">
            <QRControls config={config} onChange={updateConfig} />
            <p
              className="rounded-lg bg-slate-50 px-3 py-2 text-xs leading-5 text-slate-600"
              role="status"
            >
              {canGenerate
                ? isUrlLike
                  ? t.qr.validUrl
                  : t.qr.encodedText
                : t.qr.emptyState}
            </p>
          </div>
          <QRStylePanel config={config} onChange={updateConfig} />
        </Card>

        <Card className="h-fit space-y-5 p-4 sm:p-5 lg:sticky lg:top-24">
          <QRPreview config={config} hasValue={canGenerate} ref={qrPreviewRef} />
          <QRDownloadActions
            canDownload={canDownload && canUseCreationAction}
            onDownloadPng={handleDownloadPng}
            onReset={resetConfig}
          />
          {!isSignedInLocally ? (
            <div className="rounded-lg border border-slate-200 bg-white p-4 text-sm">
              <div className="flex items-center justify-between gap-3">
                <p className="font-semibold text-ink">{t.qr.anonymousLimitTitle}</p>
                <p className="text-xs font-medium text-slate-500">
                  {remaining}/{limit} {t.qr.remainingShort}
                </p>
              </div>
              <p className="mt-2 text-xs leading-5 text-slate-500">
                {t.qr.anonymousLeft}: {remaining}/{limit}. {t.qr.used}{" "}
                {Math.min(used, limit)}/{limit}. {t.qr.localLimitHelp}
              </p>
              {limitFeedback || !canCreate ? (
                <p className="mt-3 rounded-md bg-amber-50 p-2 text-xs leading-5 text-amber-900">
                  {limitFeedback ??
                    t.qr.anonymousLimitReached}
                </p>
              ) : null}
            </div>
          ) : (
            <div className="rounded-lg border border-teal-100 bg-teal-50/80 p-4 text-xs leading-5 text-teal-950">
              {t.qr.localProfileNoSync}
            </div>
          )}
          <div className="space-y-3 rounded-lg border border-slate-200 bg-white p-4">
            <div>
              <p className="text-sm font-semibold text-ink">{t.qr.localHistoryTitle}</p>
              <p className="mt-1 text-xs leading-5 text-slate-500">
                {t.qr.alphaBrowserOnly}
              </p>
            </div>
            <Button
              aria-label="Save current QR creation locally"
              className="h-11 w-full"
              disabled={!canGenerate || !canUseCreationAction}
              onClick={handleSaveLocally}
              type="button"
              variant="secondary"
            >
              {t.qr.saveLocally}
            </Button>
            <p className="min-h-5 text-xs text-slate-500" role="status">
              {saveStatus === "success" ? t.qr.savedLocally : null}
              {saveStatus === "error" ? t.qr.saveError : null}
            </p>
          </div>
          <StaticQRNotice />
        </Card>
      </section>

      <CreationHistory
        feedback={historyFeedback}
        onClearAll={handleClearHistory}
        onDelete={handleDeleteCreation}
        onDuplicate={handleDuplicateCreation}
        onLoad={handleLoadCreation}
        records={records}
      />
    </>
  );
}
