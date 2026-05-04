import { STORAGE_KEYS } from "./storageKeys";
import { normalizeQRConfig } from "@/lib/qr/qrDefaults";
import type { QRCreationRecord } from "@/types/history";

function canUseLocalStorage() {
  return typeof window !== "undefined" && Boolean(window.localStorage);
}

function sortByMostRecent(records: QRCreationRecord[]) {
  return [...records].sort((firstRecord, secondRecord) => {
    const firstDate = new Date(firstRecord.updatedAt || firstRecord.createdAt).getTime();
    const secondDate = new Date(secondRecord.updatedAt || secondRecord.createdAt).getTime();

    return secondDate - firstDate;
  });
}

function parseHistory(value: string | null): QRCreationRecord[] {
  if (!value) {
    return [];
  }

  const parsedValue: unknown = JSON.parse(value);

  if (!Array.isArray(parsedValue)) {
    return [];
  }

  return parsedValue.filter((record): record is QRCreationRecord => {
    return (
      typeof record === "object" &&
      record !== null &&
      "id" in record &&
      "config" in record &&
      "createdAt" in record &&
      "updatedAt" in record
    );
  }).map((record) => ({
    ...record,
    config: normalizeQRConfig(record.config),
  }));
}

export function getHistory(): QRCreationRecord[] {
  if (!canUseLocalStorage()) {
    return [];
  }

  try {
    return sortByMostRecent(parseHistory(window.localStorage.getItem(STORAGE_KEYS.QR_HISTORY)));
  } catch {
    return [];
  }
}

export function saveHistory(records: QRCreationRecord[]) {
  if (!canUseLocalStorage()) {
    return false;
  }

  try {
    const uniqueRecords = Array.from(
      new Map(records.map((record) => [record.id, record])).values(),
    );

    window.localStorage.setItem(
      STORAGE_KEYS.QR_HISTORY,
      JSON.stringify(sortByMostRecent(uniqueRecords)),
    );

    return true;
  } catch {
    return false;
  }
}

export function addCreation(record: QRCreationRecord) {
  const records = getHistory().filter((currentRecord) => currentRecord.id !== record.id);
  return saveHistory([record, ...records]);
}

export function updateCreation(id: string, record: Partial<QRCreationRecord>) {
  const records = getHistory();
  const nextRecords = records.map((currentRecord) =>
    currentRecord.id === id
      ? {
          ...currentRecord,
          ...record,
          id,
          updatedAt: record.updatedAt ?? new Date().toISOString(),
        }
      : currentRecord,
  );

  return saveHistory(nextRecords);
}

export function deleteCreation(id: string) {
  return saveHistory(getHistory().filter((record) => record.id !== id));
}

export function clearHistory() {
  if (!canUseLocalStorage()) {
    return false;
  }

  try {
    window.localStorage.removeItem(STORAGE_KEYS.QR_HISTORY);
    return true;
  } catch {
    return false;
  }
}

export function findCreationById(id: string) {
  return getHistory().find((record) => record.id === id) ?? null;
}

export function getQRHistory() {
  return getHistory();
}
