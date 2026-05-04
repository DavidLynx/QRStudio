// All localStorage keys are centralized to avoid accidental collisions.
export const STORAGE_KEYS = {
  QR_HISTORY: "qr-studio:history",
  ANONYMOUS_USAGE: "qr-studio:anonymous-usage",
  LOCAL_PROFILE: "qr-studio:local-profile",
  LANGUAGE: "qr-studio:language",
} as const;

export const ANONYMOUS_CREATION_LIMIT = 10;
