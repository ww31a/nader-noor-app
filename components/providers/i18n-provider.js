"use client";

import { createInstance } from "i18next";
import { I18nextProvider, initReactI18next } from "react-i18next";
import { useMemo } from "react";
import { defaultLocale } from "@/lib/i18n/settings";

export function I18nProvider({ children, locale, resources }) {
  const i18n = useMemo(() => {
    const instance = createInstance();

    instance.use(initReactI18next).init({
      fallbackLng: defaultLocale,
      interpolation: {
        escapeValue: false,
      },
      lng: locale,
      resources,
    });

    return instance;
  }, [locale, resources]);

  return <I18nextProvider i18n={i18n}>{children}</I18nextProvider>;
}
