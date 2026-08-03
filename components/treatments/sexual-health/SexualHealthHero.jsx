'use client'

import React from 'react'
import {Button} from '@/components/ui/button'

function useCountUp(target, inView, duration = 1400) {
  const [value, setValue] = React.useState(0)

  React.useEffect(() => {
    if (!inView) return
    let start = null
    let raf

    const tick = timestamp => {
      if (start === null) start = timestamp
      const progress = Math.min((timestamp - start) / duration, 1)
      setValue(Math.round(progress * target))
      if (progress < 1) raf = requestAnimationFrame(tick)
    }

    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, target, duration])

  return value
}

export function SexualHealthHero({section, ctaLabel, locale = 'en', brand}) {
  const badgeRef = React.useRef(null)
  const [inView, setInView] = React.useState(false)

  React.useEffect(() => {
    const el = badgeRef.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          requestAnimationFrame(() => {
            requestAnimationFrame(() => setInView(true))
          })
          observer.disconnect()
        }
      },
      {threshold: 0.3}
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const percent = useCountUp(78, inView)

  if (!section) return null

  const isRtl = locale === 'ar'

  const translations = {
    en: {
      wellBeing: 'Well-being',
      improved: 'Improved',
      progress: 'Progress',
      treatment: 'Treatment',
    },
    ar: {
      wellBeing: 'الراحة والصحة',
      improved: 'تحسن',
      progress: 'التقدم',
      treatment: 'العلاج',
    },
  }

  const t = translations[locale] || translations.en

  return (
    <section
      className="relative w-full py-10 md:py-16 lg:py-24 bg-white"
      dir={isRtl ? 'rtl' : 'ltr'}
    >
      <div className="container-page px-4 sm:px-6 mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-start">
          <div className="max-w-[500px] lg:col-span-6 flex flex-col justify-center">
            <h1 className="text-2xl sm:text-2xl md:text-6xl tracking-tight text-slate-900 leading-[1.12] mb-6">
              <span>{section.title?.before}</span>{' '}
              <span className="block font-display font-medium text-[#FF4000] mt-1">
                {section.title?.accent}
              </span>
            </h1>

            <p className="text-[15px] sm:text-[16px] text-slate-600 font-normal leading-relaxed mb-8 max-w-xl">
              {section.description}
            </p>

            <ul className={`flex flex-col gap-4 mb-9 max-w-lg ${inView ? 'in-view' : ''}`}>
              {section.bullets.map((bullet, idx) => (
                <li
                  key={idx}
                  className="hero-feature-reveal flex items-start gap-3 text-sm sm:text-base font-medium text-black/70"
                  style={{'--stagger': idx}}
                >
                  <img
                    src="/images/nader/common/icons/check-orange.svg"
                    alt="Verified"
                    className="size- shrink-0 object-contain"
                    aria-hidden="true"
                  />
                  <span className="mt-0.5">{bullet}</span>
                </li>
              ))}
            </ul>

            <Button
              variant="secondary"
              className="w-full sm:w-auto px-8 py-4 self-start text-center"
            >
              {ctaLabel || section.cta}
            </Button>
          </div>

          <div className="lg:col-span-6 relative flex items-center justify-center lg:justify-end">
            <div className="rounded-[32px] md:rounded-[40px] overflow-hidden relative w-full max-w-[540px] aspect-[4/5] sm:aspect-[1.15/1] lg:aspect-[4/4.2] shadow-sm bg-slate-50">
              <img
                src={`/images/${brand}/sexualhealth/sexualhero.png`}
                alt="Personalized health optimization workflow"
                className="w-full h-full object-cover object-center"
              />
            </div>

            <div
              ref={badgeRef}
              className={`absolute -bottom-4 w-[190px] sm:w-[220px] rounded-3xl p-5 backdrop-blur-xl border text-white flex flex-col ${
                isRtl
                  ? 'right-2 sm:right-6 md:right-12 lg:-right-6'
                  : 'left-2 sm:left-6 md:left-12 lg:-left-6'
              }`}
              style={{
                background:
                  'linear-gradient(135deg, rgba(30, 28, 26, 0.72) 0%, rgba(15, 14, 12, 0.82) 100%)',
                borderColor: 'rgba(255, 255, 255, 0.12)',
              }}
            >
              <span
                className={`text-xs font-medium text-slate-300 block mb-3 ${isRtl ? 'text-right' : 'text-left'}`}
              >
                {t.wellBeing}
              </span>

              <div className="relative w-28 h-28 mx-auto my-2 flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                  <path
                    className="text-white/20"
                    stroke="currentColor"
                    strokeWidth="3"
                    fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                  <path
                    className="text-[#FF4000]"
                    stroke="currentColor"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                    fill="none"
                    pathLength="100"
                    style={{
                      strokeDasharray: 100,
                      strokeDashoffset: inView ? 100 - 78 : 100,
                      transition: 'stroke-dashoffset 1.4s cubic-bezier(0.16, 1, 0.3, 1) 200ms',
                    }}
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                  <span className="text-[10px] font-medium text-slate-400 leading-none">
                    {t.improved}
                  </span>
                  <span className="text-xl font-bold tracking-tight text-white mt-0.5 tabular-nums">
                    {percent}%
                  </span>
                </div>
                <span
                  className={`absolute top-4 bg-white text-black font-bold text-[9px] px-1.5 py-0.5 rounded shadow-sm scale-95 tabular-nums ${
                    isRtl ? 'left-1' : 'right-1'
                  }`}
                >
                  {percent}%
                </span>
              </div>

              <div className="flex items-center justify-center gap-4 mt-3 text-[10px] font-medium text-slate-300 border-t border-white/5 pt-3">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-1 rounded-full bg-[#FF4000]" />
                  <span>{t.progress}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-1 rounded-full bg-white/30" />
                  <span>{t.treatment}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
