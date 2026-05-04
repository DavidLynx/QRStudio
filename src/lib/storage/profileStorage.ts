import { STORAGE_KEYS } from "./storageKeys";
import type { LocalProfile } from "@/types/user";

export const LOCAL_PROFILE_CHANGED_EVENT = "qr-studio:local-profile-changed";

function canUseLocalStorage() {
  return typeof window !== "undefined" && Boolean(window.localStorage);
}

function notifyLocalProfileChanged() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(LOCAL_PROFILE_CHANGED_EVENT));
  }
}

function isLocalProfile(value: unknown): value is LocalProfile {
  return (
    typeof value === "object" &&
    value !== null &&
    "id" in value &&
    "name" in value &&
    "createdAt" in value &&
    "isLocalOnly" in value
  );
}

export function getLocalProfile() {
  if (!canUseLocalStorage()) {
    return null;
  }

  try {
    const rawProfile = window.localStorage.getItem(STORAGE_KEYS.LOCAL_PROFILE);

    if (!rawProfile) {
      return null;
    }

    const parsedProfile: unknown = JSON.parse(rawProfile);
    return isLocalProfile(parsedProfile) ? parsedProfile : null;
  } catch {
    return null;
  }
}

export function saveLocalProfile(profile: LocalProfile) {
  if (!canUseLocalStorage()) {
    return false;
  }

  try {
    window.localStorage.setItem(STORAGE_KEYS.LOCAL_PROFILE, JSON.stringify(profile));
    notifyLocalProfileChanged();
    return true;
  } catch {
    return false;
  }
}

export function clearLocalProfile() {
  if (!canUseLocalStorage()) {
    return false;
  }

  try {
    window.localStorage.removeItem(STORAGE_KEYS.LOCAL_PROFILE);
    notifyLocalProfileChanged();
    return true;
  } catch {
    return false;
  }
}

export function hasLocalProfile() {
  return getLocalProfile() !== null;
}
