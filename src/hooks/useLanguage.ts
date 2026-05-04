"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { dictionaries } from "@/lib/i18n/dictionaries";
import { STORAGE_KEYS } from "@/lib/storage/storageKeys";
import type { Language } from "@/types/language";

const DEFAULT_LANGUAGE: Language = "es";
const LANGUAGE_CHANGED_EVENT = "qr-studio:language-changed";

function isLanguage(value: string | null): value is Language {
  return value === "es" || value === "en";
}

function readStoredLanguage(): Language {
  if (typeof window === "undefined") {
    return DEFAULT_LANGUAGE;
  }

  try {
    const storedLanguage = window.localStorage.getItem(STORAGE_KEYS.LANGUAGE);
    return isLanguage(storedLanguage) ? storedLanguage : DEFAULT_LANGUAGE;
  } catch {
    return DEFAULT_LANGUAGE;
  }
}

export function useLanguage() {
  const [language, setLanguageState] = useState<Language>(DEFAULT_LANGUAGE);

  useEffect(() => {
    let isMounted = true;

    queueMicrotask(() => {
      if (isMounted) {
        setLanguageState(readStoredLanguage());
      }
    });

    function handleLanguageChange() {
      setLanguageState(readStoredLanguage());
    }

    window.addEventListener(LANGUAGE_CHANGED_EVENT, handleLanguageChange);
    window.addEventListener("storage", handleLanguageChange);

    return () => {
      isMounted = false;
      window.removeEventListener(LANGUAGE_CHANGED_EVENT, handleLanguageChange);
      window.removeEventListener("storage", handleLanguageChange);
    };
  }, []);

  const setLanguage = useCallback((nextLanguage: Language) => {
    setLanguageState(nextLanguage);

    try {
      window.localStorage.setItem(STORAGE_KEYS.LANGUAGE, nextLanguage);
      window.dispatchEvent(new Event(LANGUAGE_CHANGED_EVENT));
    } catch {
      // Keep in-memory language if storage is unavailable.
    }
  }, []);

  const toggleLanguage = useCallback(() => {
    setLanguage(language === "es" ? "en" : "es");
  }, [language, setLanguage]);

  return useMemo(
    () => ({
      language,
      setLanguage,
      toggleLanguage,
      t: dictionaries[language],
      isSpanish: language === "es",
      isEnglish: language === "en",
    }),
    [language, setLanguage, toggleLanguage],
  );
}
