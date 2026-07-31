'use client'

import React, {useEffect, useRef, useState} from 'react'

export function PrivacySection({section, renderMedia, locale, brand}) {
  const [inView, setInView] = useState(false)
  const sectionRef = useRef(null)
  const isRtl = locale === 'ar'

  const icon = brand === 'noor' ? '/images/icons/step-pink.svg' : '/images/icons/step-blue.svg'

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

  return (
    <section
      ref={sectionRef}
      className={`py-16 md:py-24 bg-white ${inView ? 'in-view' : ''}`}
      dir={isRtl ? 'rtl' : 'ltr'}
    >
      <div className="container-page">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {/* Left Side Content Card */}
          <div
            className="treatment-grid-card-reveal rounded-[40px] p-8 sm:p-12 md:p-14 flex flex-col justify-center bg-white"
            style={{
              borderColor: '#DFDFDF',
              borderWidth: '1px',
              '--stagger': 0,
            }}
          >
            {/* Top Label Tag */}
            <div className="inline-flex items-center gap-2 mb-5">
              <img src={icon} alt="" className="size-5" />
              <span className="text-xs sm:text-sm font-semibold text-slate-800 tracking-normal">
                {section.label}
              </span>
            </div>

            {/* Typography Heading Block */}
            <h2 className="text-4xl sm:text-5xl tracking-tight text-slate-900 leading-[1.1] mb-6">
              {section.title?.before}{' '}
              <span className="font-display font-medium text-[var(--color-accent)]">
                {section.title?.accent}
              </span>{' '}
              <span className="font-normal">{section.title?.after}</span>
            </h2>

            {/* Subtext Description */}
            <p className="text-sm sm:text-base text-slate-500 font-normal leading-relaxed mb-10 max-w-xl">
              {section.description}
            </p>

            {/* Numbered Row Items (Staggered horizontal slide-in) */}
            <div className="space-y-6">
              {section.items?.map((item, i) => (
                <div
                  key={i}
                  className="hero-feature-reveal flex items-start gap-4"
                  style={{'--stagger': 2 + i}}
                >
                  {/* Circle Number Badge */}
                  <div className="w-8 h-8 rounded-full bg-[var(--color-accent)] flex items-center justify-center shrink-0 text-white text-xs font-bold font-sans">
                    {item.number}
                  </div>

                  {/* Row Content */}
                  <div className="flex flex-col gap-1">
                    <h3 className="text-base font-bold text-slate-900 tracking-tight">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-[14px] text-slate-500 font-normal leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Side Media Card */}
          <div
            className="treatment-grid-card-reveal rounded-[40px] overflow-hidden relative bg-slate-100 flex items-center justify-center min-h-[400px] md:min-h-full"
            style={{'--stagger': 1}}
          >
            {renderMedia ? (
              renderMedia
            ) : (
              <div className="w-full h-full bg-slate-200 animate-pulse" />
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
