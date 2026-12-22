import type { Locale } from "@/i18n/config";
import { en } from "./en";
import { es, type Dictionary } from "./es";

const dictionaries = { es, en } satisfies Record<Locale, Dictionary>;

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

export type { Dictionary };