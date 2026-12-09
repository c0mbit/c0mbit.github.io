import { cs } from "./cs";
import { en } from "./en";
import { ru } from "./ru";
import type { Dictionary, Language } from "./types";

export const supportedLanguages: readonly Language[] = ["en", "cs", "ru"];

export const defaultLanguage: Language = "en";

export const languageStorageKey = "portfolio.language";

export const dictionaries: Record<Language, Dictionary> = { en, cs, ru };

export function isLanguage(value: unknown): value is Language {
  return typeof value === "string" && (supportedLanguages as readonly string[]).includes(value);
}

export function readStoredLanguage(): Language {
  try {
    const stored = window.localStorage.getItem(languageStorageKey);
    return isLanguage(stored) ? stored : defaultLanguage;
  } catch {
    return defaultLanguage;
  }
}

export function persistLanguage(language: Language): void {
  try {
    window.localStorage.setItem(languageStorageKey, language);
  } catch {
    return;
  }
}
