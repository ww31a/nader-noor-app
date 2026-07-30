import {Button} from '@/components/ui/button'
import {localizedPath} from '@/lib/i18n/routing'
import Image from 'next/image'

export function SexualHealthSpotlight({section, locale, brand}) {
  const isRtl = locale === 'ar'
  const heroImage =
    locale === 'ar'
      ? `/images/${brand}/landing/better-sex_ar.png`
      : `/images/${brand}/landing/better-sex.png`

  return (
    <section
      className="relative overflow-hidden py-12 sm:py-20 px-4 min-h-[640px] flex items-center justify-center bg-cover bg-center transition-all duration-300 bg-no-repeat"
      style={{
        backgroundImage: `url('/images/${brand}/landing/better-sex-bg.jpg')`,
      }}
      dir={isRtl ? 'rtl' : 'ltr'}
    >
      <div className="w-full max-w-6xl mx-auto relative z-10">
        <div className="w-full rounded-[40px] overflow-hidden border border-white/40 bg-white/40 backdrop-blur-md shadow-xl grid grid-cols-1 md:grid-cols-2 items-stretch">
          <div className="p-8 sm:p-12 md:p-14 lg:p-16 flex flex-col justify-center order-1 md:order-2">
            <div className="inline-flex items-center gap-2 mb-4">
              <img
                src={section.icon || `/images/icons/step-red.svg`}
                alt=""
                className="size-5 shrink-0"
              />
              <span className="text-xs tracking-wider uppercase text-slate-800/60">
                {section.label || 'Sexual Health'}
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-[40px] lg:text-[46px] tracking-tight leading-[1.15] text-slate-900">
              {section.title.before}{' '}
              <span className="font-display font-normal text-[var(--color-accent)] inline-block mx-1">
                {section.title.accent}
              </span>
            </h2>

            <p className="mt-5 text-base text-slate-700 leading-relaxed max-w-md">
              {section.description}
            </p>

            <div className="mt-8">
              <Button
                href={localizedPath('/treatments/sexual-health', locale)}
                variant="secondary"
                className="rounded-full px-8 py-3 bg-black text-white font-semibold text-sm hover:opacity-90"
              >
                {section.cta || 'See If You Qualify'}
              </Button>
            </div>
          </div>

          <div className="relative min-h-[300px] sm:min-h-[380px] md:min-h-full order-2 md:order-1 select-none pointer-events-none">
            <Image
              src={heroImage}
              alt="Premium Sexual Vitality Complex treatment display"
              fill
              priority
              className="object-cover object-center w-full h-full"
              sizes="(min-width: 768px) 50vw, 100vw"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
