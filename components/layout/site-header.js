'use client'

import {useState, useEffect} from 'react'
import Link from 'next/link'
import {usePathname} from 'next/navigation'
import {Button} from '@/components/ui/button'
import {localizedPath, stripLocale} from '@/lib/i18n/routing'
import {localeNames} from '@/lib/i18n/settings'
import {MdLanguage} from 'react-icons/md'
import {cn} from '@/lib/utils'

function TrustIcon({icon, isSubpage}) {
  if (!icon) {
    return (
      <span className="inline-flex size-4 items-center justify-center rounded-full bg-white/90 text-[10px] font-black text-slate-700">
        +
      </span>
    )
  }
  return (
    <img
      src={icon}
      alt=""
      className={`size-4 shrink-0 ${isSubpage ? 'brightness-0' : ''}`}
      aria-hidden="true"
    />
  )
}

export function TrustMarquee({items = [], isSubpage = false}) {
  if (!items.length) return null
  const repeatedItems = [...items, ...items, ...items]

  return (
    <div
      key={isSubpage ? 'marquee-subpage' : 'marquee-home'}
      dir="ltr"
      className={`overflow-hidden border-b py-2 ${
        isSubpage ? 'border-black/10 text-black/80' : 'border-white/20 bg-white/20 text-white/95'
      }`}
      style={isSubpage ? {background: 'var(--color-marquee-subpage-bg)'} : undefined}
    >
      <div className="marquee-mask flex min-w-max animate-[marquee_28s_linear_infinite] gap-14 px-6 text-xs font-bold">
        {repeatedItems.map((item, index) => (
          /* Wrap the text inside with dir="auto" or "rtl" to preserve correct script rendering for Arabic strings */
          <span className="inline-flex items-center gap-2" key={`${item.text}-${index}`} dir="auto">
            <TrustIcon icon={item.icon} isSubpage={isSubpage} />
            {item.text}
          </span>
        ))}
      </div>
    </div>
  )
}

function LanguageSwitcher({locale, isSubpage = false, variant}) {
  const pathname = usePathname()
  const otherLocale = locale === 'en' ? 'ar' : 'en'
  const otherName = localeNames[otherLocale]

  const targetCleanPath = stripLocale(pathname)
  const dynamicTargetUrl = localizedPath(targetCleanPath, otherLocale)

  return (
    <Button
      href={dynamicTargetUrl}
      variant={variant || (isSubpage ? 'outlineInvertBlack' : 'outlineInvert')}
      size="sm"
      className="[direction:ltr]"
    >
      <span className="inline-flex items-center gap-2">
        <MdLanguage size={18} className="shrink-0" />
        <span className="text-sm font-medium">{otherName}</span>
      </span>
    </Button>
  )
}

export function SiteHeader({actions, brandName, locale, trustItems, nav, menu, theme}) {
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()

  const cleanPath = pathname ? pathname.replace(/\/$/, '') : ''
  const isHomepage =
    cleanPath === '' || cleanPath === `/${locale}` || cleanPath === `/en` || cleanPath === `/ar`
  const isSubpage = theme === 'subpage' || (!isHomepage && theme !== 'home')

  const otherLocale = locale === 'en' ? 'ar' : 'en'
  const otherName = localeNames[otherLocale]
  const targetCleanPath = stripLocale(pathname)
  const dynamicTargetUrl = localizedPath(targetCleanPath, otherLocale)

  const menuTranslations = menu || {
    explore: locale === 'ar' ? 'استكشف' : 'Explore',
    howItWorks: locale === 'ar' ? 'كيف يعمل' : 'How it works',
    about: locale === 'ar' ? 'من نحن' : 'About',
    help: locale === 'ar' ? 'المساعدة' : 'Help',
    contact: locale === 'ar' ? 'اتصل بنا' : 'Contact',
  }

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  return (
    <header
      className={`absolute inset-x-0 top-0 z-50 w-full ${isSubpage ? 'text-black' : 'text-white'}`}
    >
      <TrustMarquee items={trustItems} isSubpage={isSubpage} />

      <nav className="container-page flex items-center justify-between py-6 relative z-50">
        {/* Brand Logo */}
        <Link
          aria-label={`${brandName} home`}
          className="shrink-0 font-display-fixed text-2xl font-medium tracking-tight relative z-50 transition"
          href={localizedPath('/', locale)}
          onClick={() => setIsOpen(false)}
          style={isSubpage ? {color: 'var(--color-accent)'} : {color: '#ffffff'}}
        >
          {brandName}
        </Link>

        {/* Center Desktop Navigation */}
        <ul className="hidden lg:flex items-center gap-8 text-sm font-medium">
          {nav.map(item => (
            <li key={item.label}>
              <Link
                className={`transition ${
                  isSubpage ? 'text-black/80 hover:text-black' : 'text-white/80 hover:text-white'
                }`}
                href={localizedPath(item.href, locale)}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Action Blocks Container */}
        <div className="flex items-center gap-2 relative z-50 shrink-0">
          {isOpen ? (
            <Link
              key="header-lang-toggle"
              href={dynamicTargetUrl}
              className={`inline-flex h-10 w-[76px] px-0 shrink-0 items-center justify-center rounded-full border text-sm font-bold transition [direction:ltr] lg:hidden
      ${
        isSubpage
          ? 'border-black/20 text-black bg-white hover:bg-black/5'
          : 'border-white/30 text-white bg-slate-950 hover:bg-white/10'
      }`}
            >
              <span className="inline-flex items-center gap-1.5">
                <MdLanguage size={18} className="shrink-0" />
                <span>{otherName}</span>
              </span>
            </Link>
          ) : (
            <Link
              key="header-login-btn"
              href={localizedPath('/login', locale)}
              className={`inline-flex h-10 items-center justify-center rounded-full border text-sm font-medium transition-all
                w-[100px] px-0 shrink-0 sm:w-auto sm:px-5
                ${
                  isSubpage
                    ? 'border-black text-black bg-white hover:bg-black hover:text-white'
                    : 'border-white text-white bg-transparent hover:bg-white hover:text-black'
                }`}
            >
              {actions.login}
            </Link>
          )}

          <div className="hidden lg:block">
            <LanguageSwitcher locale={locale} isSubpage={isSubpage} />
          </div>

          {/* Hamburger / Close Toggle Icon */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle navigation menu"
            aria-expanded={isOpen}
            className={`inline-flex size-10 shrink-0 items-center justify-center rounded-full border transition lg:hidden ${
              isOpen
                ? isSubpage
                  ? 'border-black/20 text-black bg-white hover:bg-black/5'
                  : 'border-white/30 text-white bg-slate-950 hover:bg-white/10'
                : isSubpage
                  ? 'border-black/20 text-black hover:bg-black/5'
                  : 'border-white/20 text-white hover:bg-white/10'
            }`}
            type="button"
          >
            {isOpen ? (
              <svg
                className="size-5 block"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.5}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <span className="relative h-3 w-4">
                <span className="absolute left-0 top-0 h-px w-4 bg-current" />
                <span className="absolute left-0 top-1/2 -translate-y-1/2 h-px w-4 bg-current" />
                <span className="absolute bottom-0 left-0 h-px w-4 bg-current" />
              </span>
            )}
          </button>
        </div>
      </nav>

      {/* ─── MOBILE DROPDOWN CONTAINER ─── */}
      {isOpen && (
        <div className="absolute inset-x-0 top-full z-40 lg:hidden px-4 animate-in fade-in slide-in-from-top-2 duration-200">
          <div className="bg-white rounded-[20px] p-6 shadow-2xl border border-black/5 max-h-[80vh] overflow-y-auto flex flex-col justify-between text-black scrollbar-none">
            <div className="flex flex-col">
              <span className="text-xs font-bold text-black/40 mb-3 block tracking-wide uppercase">
                {menuTranslations.explore}
              </span>
              <ul className="flex flex-col border-b border-black/5 pb-4">
                {nav.map(item => (
                  <li key={item.label}>
                    <Link
                      onClick={() => setIsOpen(false)}
                      href={localizedPath(item.href, locale)}
                      className="flex items-center justify-between py-3 text-lg font-medium text-black hover:opacity-70 transition border-b border-black/[0.02]"
                    >
                      <span>{item.label}</span>
                      <span className="text-black/30 font-light ltr:rotate-0 rtl:rotate-180">
                        ➔
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>

              <ul className="flex flex-col pt-4 gap-3.5 text-base font-normal text-black/80">
                <li>
                  <Link
                    onClick={() => setIsOpen(false)}
                    href={localizedPath('/how-it-works', locale)}
                  >
                    {menuTranslations.howItWorks}
                  </Link>
                </li>
                <li>
                  <Link onClick={() => setIsOpen(false)} href={localizedPath('/about', locale)}>
                    {menuTranslations.about}
                  </Link>
                </li>
                <li>
                  <Link onClick={() => setIsOpen(false)} href={localizedPath('/help', locale)}>
                    {menuTranslations.help}
                  </Link>
                </li>
                <li>
                  <Link onClick={() => setIsOpen(false)} href={localizedPath('/contact', locale)}>
                    {menuTranslations.contact}
                  </Link>
                </li>
              </ul>
            </div>

            <div className="flex flex-col gap-3 mt-8 pt-4 border-t border-black/5">
              <Button
                onClick={() => setIsOpen(false)}
                href={localizedPath('/login', locale)}
                variant="muted"
                className="w-full justify-center py-4 bg-[#f3f4f6]"
              >
                {actions.login}
              </Button>
              <Button
                onClick={() => setIsOpen(false)}
                href={localizedPath('/assessment', locale)}
                variant="secondary"
                className="w-full justify-center py-4 text-center"
              >
                {actions.beginAssessment || (locale === 'ar' ? 'ابدأ التقييم' : 'Begin Assessment')}
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
