'use client'

import React, {useEffect, useRef, useState} from 'react'

export function TransparentPricing({
  section,
  accentColorClass = 'text-[#56A2CD]',
  cardGradients = {
    cardOne: 'linear-gradient(to bottom, rgba(255, 64, 0, 0.24) 0%, rgba(255, 255, 255, 0) 40%)',
    cardTwo: 'linear-gradient(to bottom, rgba(142, 190, 255, 0.28) 0%, rgba(255, 255, 255, 0) 40%)',
  },
  onPlanSelect,
  locale,
  brand,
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
      {rootMargin: '0px 0px -10% 0px', threshold: 0.2}
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  if (!section) return null

  const labelIcon = brand === 'noor' ? '/images/icons/step-pink.svg' : '/images/icons/step-blue.svg'

  return (
    <section
      ref={sectionRef}
      className={`py-12 md:py-24 bg-white ${inView ? 'in-view' : ''}`}
      dir={isRtl ? 'rtl' : 'ltr'}
    >
      <div className="container-page px-4 sm:px-6">
        {/* Header Block Section */}
        <div
          className="hero-feature-reveal text-center mb-10 md:mb-12 flex flex-col items-center"
          style={{'--stagger': 0}}
        >
          <div className="inline-flex items-center gap-2 mb-3 md:mb-4">
            <img src={labelIcon} alt="" className="size-5" />
            <span className="text-xs sm:text-sm font-semibold text-slate-800 tracking-tight">
              {section.label}
            </span>
          </div>

          <h2 className="text-[32px] sm:text-5xl tracking-tight text-slate-900 leading-[1.2] md:leading-[1.15] mb-4 mx-auto">
            {section.title?.before}{' '}
            <span className={`font-display font-medium block sm:inline ${accentColorClass}`}>
              {section.title?.accent}
            </span>
          </h2>

          <p className="text-sm sm:text-[15px] text-slate-500 font-normal max-w-md md:max-w-xl text-center leading-relaxed">
            {section.sub}
          </p>
        </div>

        {/* Pricing Cards Layout Grid Matrix */}
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6 items-stretch">
          {section.plans?.map((plan, index) => {
            const activeGradient = index === 0 ? cardGradients.cardOne : cardGradients.cardTwo

            return (
              <div
                key={plan.id}
                className="treatment-grid-card-reveal rounded-[32px] md:rounded-[40px] p-6 sm:p-10 flex flex-col justify-between bg-white relative overflow-hidden"
                style={{
                  borderColor: '#EAEAEA',
                  borderWidth: '1px',
                  backgroundImage: activeGradient,
                  '--stagger': index + 1,
                }}
              >
                {/* Upper Structural Card Group block */}
                <div>
                  <h3 className="text-2xl text-slate-900 tracking-tight mb-2">{plan.name}</h3>

                  <p className="text-[14px] text-slate-500 font-normal leading-relaxed mb-6 max-w-xs">
                    {plan.desc}
                  </p>

                  <div className="flex items-baseline gap-1 mb-5">
                    <span className="text-3xl text-slate-900 tracking-tight">{plan.price}</span>
                    <span className="text-sm text-slate-400 font-normal">{plan.period}</span>
                  </div>

                  <button
                    onClick={() => onPlanSelect?.(plan)}
                    className="w-full py-3.5 md:py-4 px-6 rounded-full bg-black text-white text-sm font-semibold hover:bg-[var(--color-accent)] hover:text-white! transition active:scale-[0.98] mb-6 md:mb-8 shadow-sm cursor-pointer"
                  >
                    {plan.buttonText}
                  </button>

                  {/* Checklist Header Parameter */}
                  <h4 className="text-sm text-slate-900 mb-4">{plan.featuresTitle}</h4>

                  {/* Feature Content Vector Rows */}
                  <ul className="space-y-3">
                    {plan.features?.map((feat, i) => (
                      <li
                        key={i}
                        className="flex items-center gap-3 text-[14px] text-slate-600 font-normal"
                      >
                        {/* Circular Thin Check Icon */}
                        <svg
                          className="w-[18px] h-[18px] text-slate-400 shrink-0"
                          viewBox="0 0 20 20"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.2"
                        >
                          <circle cx="10" cy="10" r="8.5" />
                          <path strokeLinecap="round" strokeLinejoin="round" d="M7 10.5l2 2 4-4" />
                        </svg>
                        <span className="text-slate-600 font-normal">{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
