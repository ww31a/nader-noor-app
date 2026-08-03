'use client'

import React, {useEffect, useRef, useState} from 'react'

export function PrivacyDiscretionBlock({
  section,
  locale = 'en',
  brand = 'nader',
  themeColor = '#FF4000',
  rightSideImage,
}) {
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

  const icon = brand === 'noor' ? '/images/icons/step-pink.svg' : '/images/icons/step-orange.svg'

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
            className="treatment-grid-card-reveal rounded-[40px] p-8 sm:p-12 md:p-14 flex flex-col justify-center bg-white text-left rtl:text-right"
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
            <h2 className="text-4xl sm:text-5xl tracking-tight text-slate-900 leading-[1.1] mb-6 text-left rtl:text-right">
              {section.titleBefore}{' '}
              <span className="font-display font-medium" style={{color: themeColor}}>
                {section.titleAccent}
              </span>{' '}
              <span className="font-normal">{section.titleAfter}</span>
            </h2>

            {/* Subtext Description */}
            <p className="text-sm sm:text-base text-slate-500 font-normal leading-relaxed mb-10 max-w-xl text-left rtl:text-right">
              {section.description}
            </p>

            {/* Numbered Row Items */}
            <div className="space-y-6">
              {section.items?.map((item, idx) => (
                <div
                  key={idx}
                  className="hero-feature-reveal flex items-start gap-4"
                  style={{'--stagger': 2 + idx}}
                >
                  {/* Circle Number Badge */}
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 text-white text-xs font-bold font-sans shadow-sm"
                    style={{backgroundColor: themeColor}}
                  >
                    {item.number || idx + 1}
                  </div>

                  {/* Row Content */}
                  <div className="flex flex-col gap-1 text-left rtl:text-right">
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
            className="treatment-grid-card-reveal rounded-[40px] overflow-hidden relative bg-slate-100 flex items-center justify-center min-h-[400px] md:min-h-full lg:min-h-[600px]"
            style={{'--stagger': 1}}
          >
            {rightSideImage ? (
              <div className="absolute inset-0 w-full h-full object-cover z-0">
                {rightSideImage}
              </div>
            ) : (
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent z-10" />
            )}

            {/* Core Display Overlay Typography (Nader only) */}
            {brand === 'nader' && section.overlayText && (
              <div className="relative z-20 text-center px-6 mix-blend-initial pointer-events-none select-none">
                <h3 className="text-5xl sm:text-6xl font-display text-white/95 font-normal tracking-tight drop-shadow-sm">
                  {section.overlayText}
                </h3>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
