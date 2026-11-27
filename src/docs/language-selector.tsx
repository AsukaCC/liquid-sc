export type Language = "en" | "ar" | "he"

export type TranslationEntry = {
  dir: "ltr" | "rtl"
  values: Record<string, string>
}

export type Translations = Record<string, TranslationEntry>

export function useTranslation<T extends Translations>(
  translations: T,
  language: keyof T & string,
) {
  const entry = translations[language]
  return {
    dir: entry.dir,
    language: language as Language,
    t: entry.values,
  }
}
