import { ANONYMOUS_CREATION_LIMIT, STORAGE_KEYS } from "./storageKeys";

export const ANONYMOUS_USAGE_CHANGED_EVENT = "qr-studio:anonymous-usage-changed";

function canUseLocalStorage() {
  return typeof window !== "undefined" && Boolean(window.localStorage);
}

function notifyAnonymousUsageChanged() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(ANONYMOUS_USAGE_CHANGED_EVENT));
  }
}

export function getAnonymousUsage() {
  if (!canUseLocalStorage()) {
    return 0;
  }

  try {
    const rawUsage = window.localStorage.getItem(STORAGE_KEYS.ANONYMOUS_USAGE);
    const usage = Number(rawUsage);

    return Number.isFinite(usage) && usage > 0 ? usage : 0;
  } catch {
    return 0;
  }
}

export function incrementAnonymousUsage() {
  if (!canUseLocalStorage()) {
    return getAnonymousUsage();
  }

  try {
    const nextUsage = getAnonymousUsage() + 1;
    window.localStorage.setItem(STORAGE_KEYS.ANONYMOUS_USAGE, String(nextUsage));
    notifyAnonymousUsageChanged();
    return nextUsage;
  } catch {
    return getAnonymousUsage();
  }
}

export function resetAnonymousUsage() {
  if (!canUseLocalStorage()) {
    return false;
  }

  try {
    window.localStorage.removeItem(STORAGE_KEYS.ANONYMOUS_USAGE);
    notifyAnonymousUsageChanged();
    return true;
  } catch {
    return false;
  }
}

export function canAnonymousCreate(limit = ANONYMOUS_CREATION_LIMIT) {
  return getAnonymousUsage() < limit;
}

export function getRemainingAnonymousCreations(limit = ANONYMOUS_CREATION_LIMIT) {
  return Math.max(limit - getAnonymousUsage(), 0);
}
