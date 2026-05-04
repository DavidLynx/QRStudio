export type Language = "es" | "en";

export type Dictionary = typeof import("@/lib/i18n/dictionaries").dictionaries.en;
export type DictionaryMap = Record<Language, Dictionary>;
