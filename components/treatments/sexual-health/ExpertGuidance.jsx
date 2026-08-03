'use client'

import React, {useEffect, useRef, useState} from 'react'

export function ExpertGuidance({section, themeColor = '#FF4000', leftSideImage, locale}) {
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

  return (
    <section
      ref={sectionRef}
      className={`py-16 px-4 sm:px-6 lg:px-8 bg-white ${inView ? 'in-view' : ''}`}
      dir={isRtl ? 'rtl' : 'ltr'}
    >
      <div className="flex flex-col-reverse md:grid md:grid-cols-2 gap-8 items-stretch">
        {/* Left Graphics Canvas Box Container */}
        <div
          className="treatment-grid-card-reveal rounded-[40px] relative overflow-hidden flex items-center justify-center min-h-[400px] md:min-h-full"
          style={{'--stagger': 0}}
        >
          {leftSideImage ? (
            <div className="w-full h-full object-cover">{leftSideImage}</div>
          ) : (
            <div className="w-full h-full flex items-center justify-center text-slate-300 bg-slate-100">
              Placeholder Graphic Asset
            </div>
          )}
        </div>

        {/* Right Info Content Canvas Container Box */}
        <div
          className="treatment-grid-card-reveal bg-[#FAFBFD] border border-[#F0F2F5] rounded-[40px] p-8 sm:p-12 lg:p-14 flex flex-col justify-center"
          style={{'--stagger': 1}}
        >
          {/* Top Label Tag */}
          <div className="flex items-center gap-2 mb-4">
            <img src="/images/icons/step-orange.svg" alt="" className="size-5" />
            <span className="text-xs font-semibold text-slate-700 tracking-wide">
              {section.label}
            </span>
          </div>

          {/* Core Feature Typography Title */}
          <h2 className="text-3xl sm:text-4xl lg:text-[40px] text-slate-950 tracking-tight leading-[1.15] mb-5">
            {section.title}
          </h2>

          {/* Explanatory Context Copy */}
          <p className="text-sm sm:text-base text-slate-500 leading-relaxed font-normal mb-8 max-w-xl">
            {section.description}
          </p>

          {/* Custom Verification Checkmarks Checklist */}
          <ul className="space-y-4">
            {section.features?.map((feature, idx) => (
              <li
                key={idx}
                className="hero-feature-reveal flex gap-3.5 items-start text-slate-700"
                style={{'--stagger': 2 + idx}}
              >
                {/* Custom circular rounded check box asset */}
                <div className="w-5 h-5 rounded-full bg-white border border-slate-200 shadow-sm flex items-center justify-center shrink-0 mt-0.5">
                  <svg
                    className="w-2.5 h-2.5 text-slate-800 overflow-visible"
                    fill="none"
                    viewBox="0 0 10 8"
                  >
                    <path
                      d="M1 4L3.5 6.5L9 1"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>

                <span className="text-sm sm:text-[15px] font-medium leading-normal text-slate-600">
                  {feature}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
