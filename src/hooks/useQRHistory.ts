"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  addCreation,
  clearHistory,
  deleteCreation,
  findCreationById,
  getHistory,
} from "@/lib/storage/historyStorage";
import { normalizeQRConfig } from "@/lib/qr/qrDefaults";
import type { QRCreationRecord } from "@/types/history";
import type { QRConfig } from "@/types/qr";

const UNTITLED_QR_NAME = "Untitled QR";

// React-facing API for local QR history.
export function useQRHistory() {
  const [records, setRecords] = useState<QRCreationRecord[]>([]);
  const [lastSavedAt, setLastSavedAt] = useState<string | null>(null);

  const refreshHistory = useCallback(() => {
    setRecords(getHistory());
  }, []);

  useEffect(() => {
    let isMounted = true;

    queueMicrotask(() => {
      if (isMounted) {
        refreshHistory();
      }
    });

    return () => {
      isMounted = false;
    };
  }, [refreshHistory]);

  const saveCreation = useCallback(
    (config: QRConfig) => {
      if (!config.value.trim()) {
        return false;
      }

      const now = new Date().toISOString();
      const normalizedConfig = normalizeQRConfig(config);
      const existingRecord = findCreationById(normalizedConfig.id);
      const name = config.name.trim() || UNTITLED_QR_NAME;
      const record: QRCreationRecord = {
        id: normalizedConfig.id,
        name,
        config: {
          ...normalizedConfig,
          name,
          updatedAt: now,
        },
        createdAt: existingRecord?.createdAt ?? normalizedConfig.createdAt ?? now,
        updatedAt: now,
      };
      const didSave = addCreation(record);

      if (didSave) {
        setLastSavedAt(now);
        refreshHistory();
      }

      return didSave;
    },
    [refreshHistory],
  );

  const removeCreation = useCallback(
    (id: string) => {
      const didRemove = deleteCreation(id);

      if (didRemove) {
        refreshHistory();
      }

      return didRemove;
    },
    [refreshHistory],
  );

  const clearAll = useCallback(() => {
    const didClear = clearHistory();

    if (didClear) {
      refreshHistory();
    }

    return didClear;
  }, [refreshHistory]);

  const getCreation = useCallback((id: string) => findCreationById(id), []);
  const total = records.length;
  const hasHistory = useMemo(() => total > 0, [total]);

  return {
    records,
    creations: records,
    total,
    saveCreation,
    removeCreation,
    clearAll,
    getCreation,
    refreshHistory,
    lastSavedAt,
    hasHistory,
  };
}
