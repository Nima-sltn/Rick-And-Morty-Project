import { useCallback } from "react";
import { useAppStore } from "../stores/useAppStore";
import { translations, TranslationKey } from "../i18n/translations";

export function useI18n() {
  const language = useAppStore((state) => state.language);
  const setLanguage = useAppStore((state) => state.setLanguage);

  const t = useCallback(
    (key: TranslationKey): string => {
      const current = translations[language];
      if (current && key in current) {
        return current[key];
      }
      return translations.en[key] || key;
    },
    [language]
  );

  return { t, language, setLanguage };
}
