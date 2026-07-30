import Link from 'next/link'
import {localizedPath} from '@/lib/i18n/routing'
import {FaFacebookF} from 'react-icons/fa'
import {FaXTwitter} from 'react-icons/fa6'
import {AiFillInstagram} from 'react-icons/ai'
import {RiLinkedinFill} from 'react-icons/ri'

/**
 * Maps both English and Arabic compliant JSON footer strings to their respective routes.
 * Strictly avoids branded Rx marketing promotions to comply with SFDA regulations.
 */
function getLinkHref(linkName, locale) {
  const linksMap = {
    // ── English Text Keys ──
    'About Us': '/about',
    'Contact Us': '/contact',
    'How It Works': '/how-it-works',
    'Medical Experts': '/medical-experts',
    FAQ: '/faq',
    'Clinical Blog': '/blog',

    // Condition-Based Treatments & Sections (EN)
    'Weight Management': '/treatments/weight-loss',
    'Erectile Dysfunction': '/treatments/sexual-health',
    'Premature Ejaculation': '/treatments/sexual-health',
    'Hair Loss Prevention': '/treatments/hair-loss',
    'Mental Health Support': '/treatments/mental-health',
    'General Medical Solutions': '/treatments',
    'GLP-1 Medical Program': '/treatments/weight-loss',
    'Weight Loss Solutions': '/treatments/weight-loss',
    "Men's Sexual Health": '/treatments/sexual-health',
    'Performance Management': '/treatments/sexual-health',
    'Custom Clinical Formulas': '/treatments',
    'Hormone & Diagnostics': '/diagnostics',
    'Hair Restoration': '/treatments/hair-loss',
    'See All Mental Health': '/treatments/mental-health',
    'See All Medications': '/medications',

    // Therapeutic Generic Mappings (EN)
    'Escitalopram Solutions': '/treatments/mental-health',
    'Bupropion Options': '/treatments/mental-health',
    'Sertraline Options': '/treatments/mental-health',

    // Learn & Informative Pages (EN)
    'Transparent Pricing': '/pricing',
    'Insurance Info': '/insurance',
    'Clinical Quality Standards': '/quality-standards',
    'Sexual Health Insights': '/blog/sexual-health',
    'Hormonal Health Science': '/blog/hormones',
    'Hair Care Analytics': '/blog/hair-care',

    // ── Arabic Text Keys ──
    'من نحن': '/about',
    'تواصل معنا': '/contact',
    'كيف يعمل': '/how-it-works',
    'الخبراء الطبيون': '/medical-experts',
    'الأسئلة الشائعة': '/faq',
    'المدونة الطبية': '/blog',

    // Condition-Based Treatments & Sections (AR)
    'إدارة الوزن': '/treatments/weight-loss',
    'ضعف الانتصاب': '/treatments/sexual-health',
    'سرعة القذف': '/treatments/sexual-health',
    'الالوقاية من تساقط الشعر': '/treatments/hair-loss',
    'دعم الصحة النفسية': '/treatments/mental-health',
    'الحلول الطبية العامة': '/treatments',
    'برنامج حقن GLP-1 الطبي': '/treatments/weight-loss',
    'حلول إنقاص الوزن': '/treatments/weight-loss',
    'الصحة الجنسية للرجال': '/treatments/sexual-health',
    'تحسين الأداء الصحي': '/treatments/sexual-health',
    'تركيبات سريرية مخصصة': '/treatments',
    'الهرمونات والتحاليل المخبرية': '/diagnostics',
    'استعادة وتكثيف الشعر': '/treatments/hair-loss',
    'جميع علاجات الصحة النفسية': '/treatments/mental-health',
    'جميع البدائل العلاجية': '/medications',

    // Therapeutic Generic Mappings (AR)
    'بدائل إسيتالوبرام': '/treatments/mental-health',
    'بدائل بوبروبيون': '/treatments/mental-health',
    'بدائل سيرترالين': '/treatments/mental-health',

    // Learn & Informative Pages (AR)
    'شفافية الأسعار': '/pricing',
    'معلومات التأمين الصحي': '/insurance',
    'معايير الجودة السريرية': '/quality-standards',
    'حقائق عن الصحة الجنسية': '/blog/sexual-health',
    'علم وصحة الهرمونات': '/blog/hormones',
    'صحة العناية بالشعر': '/blog/hair-care',

    // ── Legal & Policy Routes ──
    'Terms & Conditions': '/terms',
    'الشروط والأحكام': '/terms',
    'Privacy Policy': '/privacy',
    'سياسة الخصوصية': '/privacy',
    'Return & Refund': '/refunds',
    'الإرجاع والاسترداد': '/refunds',
    'Telehealth Informed Consent': '/telehealth-consent',
    'موافقة العلاج عن بُعد': '/telehealth-consent',
    'Medical Disclaimer': '/medical-disclaimer',
    'إخلاء المسؤولية الطبي': '/medical-disclaimer',
    'Help Centre': '/help',
    'مركز المساعدة': '/help',
  }

  const path = linksMap[linkName] || '#'
  return path === '#' ? '#' : localizedPath(path, locale)
}

/**
 * Helper function to match social string names to their respective icons.
 */
function renderSocialIcon(social) {
  const key = typeof social === 'string' ? social.toLowerCase() : ''

  if (key.includes('facebook') || key.includes('fb'))
    return <FaFacebookF className="size-6 text-white" />
  if (key.includes('twitter') || key.includes('x'))
    return <FaXTwitter className="size-3 text-white" />
  if (key.includes('instagram') || key.includes('insta') || key === 'ig') {
    return <AiFillInstagram className="size-4 text-white" />
  }
  if (key.includes('linkedin')) return <RiLinkedinFill className="size-5 text-white" />

  return <span className="text-xs font-black text-white">{social}</span>
}

function FooterColumn({group, locale}) {
  // Checks for Rx styling flag natively across rewritten clean headers
  const isTreatmentGroup = group.title === 'Treatments' || group.title === 'العلاجات'

  return (
    <div>
      <h3 className="mb-5 text-base font-bold text-white">{group.title}</h3>
      <ul className="grid gap-4 text-sm font-medium text-white/46">
        {group.links.map(link => (
          <li key={link}>
            <Link className="transition hover:text-white" href={getLinkHref(link, locale)}>
              {link}
              {isTreatmentGroup ? <sup className="ml-1 text-[10px] font-semibold">Rx</sup> : null}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

function FooterAccordion({title, links, locale, defaultOpen = false, isTreatment = false}) {
  return (
    <details className="group py-5" open={defaultOpen}>
      <summary className="flex cursor-pointer list-none items-center justify-between text-base font-bold text-white">
        {title}
        <svg
          className="size-4 shrink-0 transition-transform duration-200 group-open:rotate-180"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2.5}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </summary>
      <ul className="mt-4 grid gap-4 text-sm font-medium text-white/46">
        {links.map(link => (
          <li key={link}>
            <Link className="transition hover:text-white" href={getLinkHref(link, locale)}>
              {link}
              {isTreatment ? <sup className="ml-1 text-[10px] font-semibold">Rx</sup> : null}
            </Link>
          </li>
        ))}
      </ul>
    </details>
  )
}

export function SiteFooter({brandName, footer, locale}) {
  return (
    <footer className="footer-surface overflow-hidden border-t border-white/10 px-0 py-12 text-white sm:py-16">
      <div className="container-page">
        <div className="w-full overflow-hidden pointer-events-none pb-4 select-none">
          <div
            dir="ltr"
            className="w-full flex justify-between font-display-fixed font-medium leading-none text-transparent text-[28vw]"
            style={{
              WebkitTextStroke: '1px var(--color-footer-wordmark-stroke)',
              WebkitMaskImage:
                'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 40%, rgba(0,0,0,0.15) 80%, rgba(0,0,0,0) 95%)',
              maskImage:
                'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 40%, rgba(0,0,0,0.15) 80%, rgba(0,0,0,0) 95%)',
            }}
          >
            {brandName
              .toLowerCase()
              .split('')
              .map((char, index) => (
                <span key={index} className="inline-block transform scale-y-[1.1] origin-bottom">
                  {char}
                </span>
              ))}
          </div>
        </div>

        {/* ── MOBILE LAYOUT ── */}
        <div className="pt-6 md:hidden">
          <div className="flex flex-col items-center text-center">
            <p className="max-w-xs text-base font-medium leading-7 text-white/45">{footer.intro}</p>
            <div className="mt-8 flex gap-3">
              {footer.socials.map(social => (
                <Link
                  className="inline-flex size-10 items-center justify-center rounded-full bg-slate-800 text-white transition hover:bg-[var(--color-accent)] hover:scale-105"
                  href="#"
                  key={social}
                  aria-label={typeof social === 'string' ? social : 'Social Link'}
                >
                  {renderSocialIcon(social)}
                </Link>
              ))}
            </div>
          </div>

          <div className="mt-10">
            {footer.groups.map((group, idx) => (
              <FooterAccordion
                key={group.title}
                title={group.title}
                links={group.links}
                locale={locale}
                defaultOpen={idx === 0}
                isTreatment={group.title === 'Treatments' || group.title === 'العلاجات'}
              />
            ))}
            <FooterAccordion title={footer.moreTitle} links={footer.legalLinks} locale={locale} />
          </div>

          <div className="mt-10 border-t border-white/15 pt-7 text-center text-base font-bold text-white/80">
            {footer.copyright}
          </div>

          {/* Regulatory details alignment row for mobile devices */}
          <div
            className="mt-4 flex flex-col items-center gap-1.5 text-center text-xs font-medium text-white/40"
            dir={locale === 'ar' ? 'rtl' : 'ltr'}
          >
            <span>{footer.crNumber}</span>
            <span>{footer.sfdaLicense}</span>
            <span>{footer.vatNumber}</span>
          </div>
        </div>

        {/* ── DESKTOP LAYOUT ── */}
        <div className="hidden md:block">
          <div className="grid gap-12 pt-10 lg:grid-cols-[1.25fr_2fr]">
            <div>
              <p className="max-w-xs text-base font-medium leading-7 text-white/45">
                {footer.intro}
              </p>
              <div className="mt-8 flex gap-3">
                {footer.socials.map(social => (
                  <Link
                    className="inline-flex size-10 items-center justify-center rounded-full bg-slate-800 text-white transition hover:bg-[var(--color-accent)] hover:scale-105"
                    href="#"
                    key={social}
                    aria-label={typeof social === 'string' ? social : 'Social Link'}
                  >
                    {renderSocialIcon(social)}
                  </Link>
                ))}
              </div>
              <h3 className="mt-10 text-base font-bold">{footer.moreTitle}</h3>
              <ul className="mt-6 grid gap-4 text-sm font-medium text-white/45">
                {footer.legalLinks.map(link => (
                  <li key={link}>
                    <Link className="transition hover:text-white" href={getLinkHref(link, locale)}>
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="grid gap-10 sm:grid-cols-2 xl:grid-cols-3">
              {footer.groups.map(group => (
                <FooterColumn group={group} key={group.title} locale={locale} />
              ))}
            </div>
          </div>
          <div className="mt-14 border-t border-white/15 pt-7 text-center text-base font-bold text-white/80">
            {footer.copyright}
          </div>

          {/* Regulatory compliance lines appended beautifully below the copyright line */}
          <div
            className="mt-3 flex flex-wrap items-center justify-center gap-x-6 gap-y-1 text-center text-xs font-medium text-white/40"
            dir={locale === 'ar' ? 'rtl' : 'ltr'}
          >
            <span>{footer.crNumber}</span>
            <span>{footer.sfdaLicense}</span>
            <span>{footer.vatNumber}</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
