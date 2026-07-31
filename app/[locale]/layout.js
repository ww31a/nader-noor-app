import {notFound} from 'next/navigation'
import {DM_Sans, Noto_Sans_Arabic} from 'next/font/google'
import localFont from 'next/font/local'
import {I18nProvider} from '@/components/providers/i18n-provider'
import {QueryProvider} from '@/components/providers/query-provider'
import {getDirection, isLocale, locales} from '@/lib/i18n/settings'
import {loadResources} from '@/lib/i18n/server'
import {getBrand} from '@/lib/brand'
import '../globals.css'

const dmSans = DM_Sans({
  variable: '--font-dm-sans',
  subsets: ['latin'],
  weight: ['500'],
  display: 'swap',
})

const notoArabic = Noto_Sans_Arabic({
  variable: '--font-noto-arabic',
  subsets: ['arabic'],
  display: 'swap',
})

// const notoArabic = localFont({
//   variable: '--font-noto-arabic',
//   display: 'swap',
//   src: [
//     {
//       path: '../../public/fonts/IBM_Plex_Sans_Arabic/IBMPlexSansArabic-Medium.ttf',
//       weight: '500',
//       style: 'normal',
//     },
//     {
//       path: '../../public/fonts/IBM_Plex_Sans_Arabic/IBMPlexSansArabic-Bold.ttf',
//       weight: '700',
//       style: 'normal',
//     },
//   ],
// })

const pangaia = localFont({
  variable: '--font-pangaia',
  display: 'swap',
  src: [
    {
      path: '../../public/fonts/pp-pangaia/PPPangaia-Medium-BF654c530cc86d5.otf',
      weight: '500',
      style: 'normal',
    },
    {
      path: '../../public/fonts/pp-pangaia/PPPangaia-Bold-BF654c530cc27f8.otf',
      weight: '700',
      style: 'normal',
    },
  ],
})

export function generateStaticParams() {
  return locales.map(locale => ({locale}))
}

export default async function LocaleLayout({children, params}) {
  const {locale} = await params

  if (!isLocale(locale)) {
    notFound()
  }

  const brand = await getBrand()

  const resources = await loadResources(locale, brand)

  return (
    <html
      lang={locale}
      dir={getDirection(locale)}
      data-brand={brand}
      className={`${dmSans.variable} ${notoArabic.variable} ${pangaia.variable} antialiased`}
      suppressHydrationWarning
    >
      <body suppressHydrationWarning>
        <QueryProvider>
          <I18nProvider locale={locale} resources={resources}>
            {children}
          </I18nProvider>
        </QueryProvider>
      </body>
    </html>
  )
}
