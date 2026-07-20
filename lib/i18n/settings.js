export const defaultLocale = "en";

export const locales = ["en", "ar"];

export const localeNames = {
  en: "EN",
  ar: "العربية",
};

// --- THE STATIC NAMESPACES ARRAY HAS BEEN REMOVED FROM HERE ---

export const localeDirections = {
  en: "ltr",
  ar: "rtl",
};

export function isLocale(locale) {
  return locales.includes(locale);
}

export function getDirection(locale) {
  return localeDirections[locale] || localeDirections[defaultLocale];
}