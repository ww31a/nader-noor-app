'use client'

import React, {useEffect, useRef, useState} from 'react'

export function AllInOneSection({section, renderMedia, locale, brand}) {
  const [inView, setInView] = useState(false)
  const sectionRef = useRef(null)
  const isRtl = locale === 'ar'

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          observer.disconnect()
        }
      },
      {rootMargin: '0px 0px -10% 0px', threshold: 0.25}
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  if (!section) return null

  const icon = brand === 'noor' ? '/images/icons/step-orange.svg' : '/images/icons/step-blue.svg'

  return (
    <section
      ref={sectionRef}
      className={`py-16 md:py-24 bg-white relative overflow-hidden ${inView ? 'in-view' : ''}`}
      dir={isRtl ? 'rtl' : 'ltr'}
    >
      {/* Ambient Background Blur Layer */}
      <div
        className="absolute w-[320px] h-[320px] md:w-[450px] md:h-[450px] rounded-full blur-[80px] md:blur-[120px] opacity-[0.22] pointer-events-none top-[-60px] right-[-40px] md:top-[10%] md:right-[-100px] z-0"
        style={{backgroundColor: '#8EBEFF'}}
      />

      <div className="container-page relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {/* Media Showcase Card */}
          <div
            className="treatment-grid-card-reveal rounded-[40px] overflow-hidden order-2 md:order-1 relative bg-slate-50 flex items-center justify-center min-h-[380px] md:min-h-full"
            style={{'--stagger': 0}}
          >
            {renderMedia ? (
              renderMedia
            ) : (
              <div className="w-full h-full bg-slate-100 animate-pulse" />
            )}
          </div>

          {/* Content Card */}
          <div
            className="treatment-grid-card-reveal rounded-[40px] p-8 sm:p-12 md:p-14 flex flex-col justify-center order-1 md:order-2 bg-white"
            style={{
              borderColor: '#DFDFDF',
              borderWidth: '1px',
              '--stagger': 1,
            }}
          >
            {/* Top Label Tag */}
            <div className="inline-flex items-center gap-2 mb-5">
              <img src={icon} alt="" className="size-5" />
              <span className="text-xs sm:text-sm font-semibold text-slate-800 tracking-normal">
                {section.label}
              </span>
            </div>

            {/* Structured Headline Block */}
            <h2 className="text-4xl sm:text-5xl tracking-tight text-slate-900 leading-[1.1] mb-6">
              <span className="font-display font-medium text-[var(--color-accent)]">
                {section.title?.accent}
              </span>{' '}
              <span className="font-normal">{section.title?.after}</span>
            </h2>

            {/* Paragraph Sub-Description */}
            <p className="text-sm sm:text-base text-slate-500 font-normal leading-relaxed mb-8 max-w-xl">
              {section.description}
            </p>

            {/* Checklist Vector Rows (Staggered feature slide-in) */}
            <ul className="space-y-4">
              {section.features?.map((feature, i) => (
                <li
                  key={i}
                  className="hero-feature-reveal flex items-start gap-3 text-xs sm:text-[14px] text-slate-700 leading-normal font-normal"
                  style={{'--stagger': 2 + i}}
                >
                  <svg
                    className="w-4 h-4 mt-0.5 text-slate-400 shrink-0"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2.5}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
