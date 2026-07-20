import {createInstance} from 'i18next'
import {initReactI18next} from 'react-i18next/initReactI18next'
import {defaultLocale, isLocale} from '@/lib/i18n/settings'

export function normalizeLocale(locale) {
  return isLocale(locale) ? locale : defaultLocale
}

// These are the only ones that live in the "treatments" subfolder
const TREATMENT_NAMESPACES = [
  'weightloss',
  'sexualhealth',
  'mentalhealth',
  'hairloss',
  'skincare',
  'labs',
]

export async function loadNamespace(locale, namespace, brand = 'nader') {
  const safeLocale = normalizeLocale(locale)

  const fileName =
    namespace === 'sexualhealth'
      ? 'sexual-health'
      : namespace === 'hairloss'
        ? 'hair-loss'
        : namespace === 'skincare'
          ? 'skin-care'
          : namespace === 'mentalhealth'
            ? 'mental-health'
            : namespace

  try {
    const data = TREATMENT_NAMESPACES.includes(namespace)
      ? (await import(`@/messages/${brand}/${safeLocale}/treatments/${fileName}.json`)).default
      : (await import(`@/messages/${brand}/${safeLocale}/${fileName}.json`)).default

    return applyBrandTokens(data, brand)
  } catch (error) {
    console.error(
      `Error loading namespace: ${namespace} (brand: ${brand}, locale: ${safeLocale})`,
      error
    )
    throw new Error(
      `Missing i18n namespace "${namespace}" for locale "${safeLocale}" and brand "${brand}".`
    )
  }
}

function applyBrandTokens(data, brand) {
  const json = JSON.stringify(data).replaceAll('{brand}', brand)
  return JSON.parse(json)
}

export async function loadResources(locale, brand = 'nader', requestedNamespaces = []) {
  const safeLocale = normalizeLocale(locale)
  const entries = await Promise.all(
    requestedNamespaces.map(async namespace => [
      namespace,
      await loadNamespace(safeLocale, namespace, brand),
    ])
  )

  return {
    [safeLocale]: Object.fromEntries(entries),
  }
}

export async function getI18n(locale, brand = 'nader', requestedNamespaces = []) {
  const safeLocale = normalizeLocale(locale)
  const resources = await loadResources(safeLocale, brand, requestedNamespaces)
  const instance = createInstance()

  await instance.use(initReactI18next).init({
    defaultNS: requestedNamespaces[0],
    fallbackLng: defaultLocale,
    interpolation: {
      escapeValue: false,
    },
    lng: safeLocale,
    ns: requestedNamespaces,
    resources,
    supportedLngs: ['en', 'ar'],
  })

  return {
    i18n: instance,
    resources,
    t: instance.getFixedT(safeLocale, requestedNamespaces),
  }
}
