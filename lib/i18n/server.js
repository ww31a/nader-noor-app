import {createInstance} from 'i18next'
import {initReactI18next} from 'react-i18next/initReactI18next'
import {defaultLocale, isLocale} from '@/lib/i18n/settings'

export function normalizeLocale(locale) {
  return isLocale(locale) ? locale : defaultLocale
}

const TREATMENT_NAMESPACES = [
  'weightloss',
  'sexualhealth',
  'mentalhealth',
  'hairloss',
  'skincare',
  'labs',
]

const FILE_NAME_MAP = {
  sexualhealth: 'sexual-health',
  hairloss: 'hair-loss',
  skincare: 'skin-care',
  mentalhealth: 'mental-health',
}

export async function loadNamespace(locale, namespace, brand = 'nader') {
  const safeLocale = normalizeLocale(locale)
  const safeBrand = typeof brand === 'string' ? brand : 'nader'
  const fileName = FILE_NAME_MAP[namespace] || namespace

  try {
    let module

    if (TREATMENT_NAMESPACES.includes(namespace)) {
      module = await import(`@/messages/${safeBrand}/${safeLocale}/treatments/${fileName}.json`)
    } else {
      module = await import(`@/messages/${safeBrand}/${safeLocale}/${fileName}.json`)
    }

    return applyBrandTokens(module.default, safeBrand)
  } catch (error) {
    console.error(
      `Error loading namespace: "${namespace}" (brand: "${safeBrand}", locale: "${safeLocale}")`,
      error
    )
    throw new Error(
      `Missing i18n namespace "${namespace}" for locale "${safeLocale}" and brand "${safeBrand}".`
    )
  }
}

function applyBrandTokens(data, brand) {
  if (!data) return {}
  // Safely capitalize brand name if needed in UI (e.g., "Nader" vs "nader")
  const brandFormatted = brand.charAt(0).toUpperCase() + brand.slice(1)

  const json = JSON.stringify(data)
    .replaceAll('{brand}', brand)
    .replaceAll('{Brand}', brandFormatted)

  return JSON.parse(json)
}

/**
 * Normalizes parameters so getI18n can be called as either:
 * - getI18n(locale, brand, ['ns1', 'ns2'])
 * - getI18n(locale, ['ns1', 'ns2'])  <-- Defaults brand to 'nader'
 */
function parseArgs(brandOrNamespaces, requestedNamespaces) {
  if (Array.isArray(brandOrNamespaces)) {
    return {
      brand: 'nader',
      namespaces: brandOrNamespaces,
    }
  }

  return {
    brand: brandOrNamespaces || 'nader',
    namespaces: Array.isArray(requestedNamespaces) ? requestedNamespaces : [],
  }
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

export async function getI18n(locale, brandOrNamespaces, requestedNamespaces) {
  const safeLocale = normalizeLocale(locale)
  const {brand, namespaces} = parseArgs(brandOrNamespaces, requestedNamespaces)

  const resources = await loadResources(safeLocale, brand, namespaces)
  const instance = createInstance()

  await instance.use(initReactI18next).init({
    defaultNS: namespaces[0],
    fallbackLng: defaultLocale,
    interpolation: {
      escapeValue: false,
    },
    lng: safeLocale,
    ns: namespaces,
    resources,
    supportedLngs: ['en', 'ar'],
  })

  return {
    i18n: instance,
    resources,
    t: instance.getFixedT(safeLocale, namespaces),
  }
}
