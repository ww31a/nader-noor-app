'use client'

import React, {useEffect, useRef, useState} from 'react'
import {Button} from '@/components/ui/button'

export function LeadMagnetCTA({
  section,
  accentColorClass = 'text-[var(--color-accent)]',
  ctaAction,
  renderImage,
  brand,
  locale,
}) {
  const [inView, setInView] = useState(false)
  const sectionRef = useRef(null)
  const isRtl = locale === 'ar'
  const data = section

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

  if (!data) return null

  const labelIcon =
    brand === 'noor' ? '/images/icons/step-orange.svg' : '/images/icons/step-blue.svg'

  return (
    <section
      ref={sectionRef}
      className={`py-12 md:py-20 bg-white ${inView ? 'in-view' : ''}`}
      dir={isRtl ? 'rtl' : 'ltr'}
    >
      <div className="container-page px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6 items-stretch">
          {/* Text/Action Block */}
          <div
            className="treatment-grid-card-reveal rounded-[32px] md:rounded-[40px] p-8 sm:p-12 lg:p-16 flex flex-col justify-center bg-[#FAFAFA]"
            style={{
              borderColor: '#EAEAEA',
              borderWidth: '1px',
              '--stagger': 0,
            }}
          >
            {/* Tag Badge */}
            <div className="inline-flex items-center gap-2 mb-6 self-start">
              <img src={labelIcon} alt="" className="size-5" />
              <span className="text-xs sm:text-sm font-semibold text-slate-800 tracking-tight">
                {data.label}
              </span>
            </div>

            {/* Main Headline */}
            <h2 className="text-[34px] sm:text-[44px] md:text-[48px] tracking-tight text-slate-900 leading-[1.15] mb-5">
              <span className={`font-display font-medium ${accentColorClass}`}>
                {data.title?.before} {data.title?.accent}
              </span>{' '}
              <span className="block sm:inline">{data.title?.after}</span>
            </h2>

            {/* Description Subtext */}
            <p className="text-[14px] sm:text-[15px] text-slate-500 font-normal leading-relaxed mb-8 max-w-sm">
              {data.description}
            </p>

            {/* Action Call Button */}
            <Button
              onClick={ctaAction}
              variant="secondary"
              size="lg"
              className="w-full sm:w-auto self-start text-center"
            >
              {data.ctaText}
            </Button>
          </div>

          {/* Media Block Frame */}
          <div
            className="treatment-grid-card-reveal rounded-[32px] md:rounded-[40px] overflow-hidden relative h-[380px] sm:h-[460px] md:h-auto min-h-[380px]"
            style={{'--stagger': 1}}
          >
            {renderImage ? renderImage : <div className="w-full h-full bg-slate-100" />}

            {/* Glassmorphic Floating Metric Badge */}
            <div
              className={`card-pop absolute bottom-6 w-[200px] sm:w-[230px] rounded-3xl p-5 backdrop-blur-xl border text-white ${
                isRtl ? 'right-6 text-right' : 'left-6 text-left'
              }`}
              style={{
                background:
                  'linear-gradient(135deg, rgba(40, 35, 30, 0.65) 0%, rgba(20, 18, 15, 0.75) 100%)',
                borderColor: 'rgba(255, 255, 255, 0.12)',
                '--stagger': 2,
              }}
            >
              <span className="text-xs font-medium text-slate-300 block mb-4">
                {data.badge?.label}
              </span>

              {/* Sparkline Visual Layout */}
              <div
                className={`flex items-end gap-[3px] h-7 mb-5 opacity-90 ${
                  isRtl ? 'flex-row-reverse' : 'flex-row'
                }`}
              >
                {[4, 6, 5, 4, 7, 8, 8, 9, 8, 10, 12, 16, 11, 9, 8, 8, 7, 7].map(
                  (barHeight, idx) => (
                    <div
                      key={idx}
                      className={`w-[4px] rounded-t-[1px] ${idx === 11 ? 'bg-[var(--color-secondary)]' : 'bg-white/40'}`}
                      style={{height: `${(barHeight / 16) * 100}%`}}
                    />
                  )
                )}
              </div>

              <div className="flex flex-col gap-0.5">
                <span className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--color-secondary)]">
                  {data.badge?.duration}
                </span>
                <span className="text-xs text-slate-300 font-normal">{data.badge?.value}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
