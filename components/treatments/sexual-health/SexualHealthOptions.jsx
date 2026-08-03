'use client'

import React, {useRef, useState, useEffect} from 'react'
import {Button} from '@/components/ui/button'

// Added locale parameter to the component signature so it receives the prop
export function SexualHealthOptions({section, locale = 'en', brand}) {
  const scrollRef = useRef(null)
  const revealRef = useRef(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const [inView, setInView] = useState(false)

  const isRtl = locale === 'ar'

  const icon = brand === 'noor' ? '/images/icons/step-pink.svg' : '/images/icons/step-orange.svg'

  // Decide which image to show based on the locale parameter (brand aware)
  const activeDysfunctionImage = isRtl
    ? `/images/${brand}/sexualhealth/discreet3_ar.png`
    : `/images/${brand}/sexualhealth/discreet3.png`

  useEffect(() => {
    const handleScroll = () => {
      if (!scrollRef.current) return
      const {scrollLeft, clientWidth} = scrollRef.current
      const index = Math.round(scrollLeft / clientWidth)
      setActiveIndex(index)
    }

    const currentRef = scrollRef.current
    if (currentRef) {
      currentRef.addEventListener('scroll', handleScroll, {passive: true})
    }
    return () => {
      if (currentRef) {
        currentRef.removeEventListener('scroll', handleScroll)
      }
    }
  }, [])

  useEffect(() => {
    const el = revealRef.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          observer.disconnect()
        }
      },
      {rootMargin: '0px 0px -10% 0px', threshold: 0.28}
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  if (!section) return null

  const {cards} = section

  return (
    <section
      className="w-full py-12 md:py-20 lg:py-24 bg-white overflow-x-hidden"
      dir={isRtl ? 'rtl' : 'ltr'}
    >
      <div ref={revealRef} className="container-page px-4 sm:px-6 mx-auto">
        {/* Header Block Frame */}
        <div className="text-center max-w-3xl mx-auto mb-10 md:mb-16">
          <div className="inline-flex items-center gap-2 mb-4">
            <img src={icon} alt="" className="size-5" />
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-800">
              {section.badge}
            </span>
          </div>
          <h2 className="text-[32px] sm:text-[42px] tracking-tight text-slate-900 leading-[1.15]">
            <span className="text-[#FF4000] font-display font-medium">{section.title?.accent}</span>{' '}
            <span>{section.title?.regular}</span>
          </h2>
        </div>

        {/* ─── MOBILE CAROUSEL LAYOUT ─── */}
        <div className={`block md:hidden ${inView ? 'in-view' : ''}`}>
          <div
            ref={scrollRef}
            className="flex overflow-x-auto snap-x snap-mandatory scrollbar-none gap-4 pb-6"
            style={{scrollbarWidth: 'none'}}
          >
            {/* Card 1: PE */}
            <div
              className="treatment-grid-card-reveal min-w-full snap-start px-1"
              style={{'--stagger': 0}}
            >
              <div className="relative rounded-[40px] overflow-hidden aspect-[9/14] min-h-[400px] bg-amber-100/40">
                <img
                  src={`/images/${brand}/sexualhealth/discreet1.png`}
                  alt={cards?.pe?.title}
                  className="w-full h-full object-cover"
                />

                {/* Precision Matte Frosted Glass Overlay */}
                <div className="absolute inset-x-4 bottom-4 backdrop-blur-2xl bg-white/25 border border-white/50 rounded-[32px] p-6 text-black shadow-lg flex flex-col items-start">
                  <h3 className="text-2xl tracking-tight mb-2 text-slate-900">
                    {cards?.pe?.title}
                  </h3>
                  <p className="text-sm text-slate-800 font-medium mb-5 leading-normal">
                    {cards?.pe?.description}
                  </p>
                  <button
                    type="button"
                    className="w-full py-3 px-5 text-sm font-medium rounded-full transition-colors duration-200 bg-black text-white! hover:bg-[var(--color-accent)] hover:text-white! active:bg-[var(--color-accent)] active:text-white! focus-visible:outline-black"
                  >
                    {cards?.pe?.cta}
                  </button>
                </div>
              </div>
            </div>

            {/* Card 2: PA */}
            <div
              className="treatment-grid-card-reveal min-w-full snap-start px-1"
              style={{'--stagger': 1}}
            >
              <div className="relative rounded-[40px] overflow-hidden aspect-[9/14] min-h-[400px] bg-slate-100">
                <img
                  src={`/images/${brand}/sexualhealth/discreet2.png`}
                  alt={cards?.pa?.title}
                  className="w-full h-full object-cover"
                />

                {/* Precision Matte Frosted Glass Overlay */}
                <div className="absolute inset-x-4 bottom-4 backdrop-blur-2xl bg-white/25 border border-white/50 rounded-[32px] p-6 text-black shadow-lg flex flex-col items-start">
                  <h3 className="text-2xl tracking-tight mb-2 text-slate-900">
                    {cards?.pa?.title}
                  </h3>
                  <p className="text-sm text-slate-800 font-medium mb-5 leading-normal">
                    {cards?.pa?.description}
                  </p>
                  <button
                    type="button"
                    className="w-full py-3 px-5 text-sm font-medium rounded-full transition-colors duration-200 bg-black text-white! hover:bg-[var(--color-accent)] hover:text-white! active:bg-[var(--color-accent)] active:text-white! focus-visible:outline-black"
                  >
                    {cards?.pa?.cta}
                  </button>
                </div>
              </div>
            </div>

            {/* Card 3: ED */}
            <div
              className="treatment-grid-card-reveal min-w-full snap-start px-1"
              style={{'--stagger': 2}}
            >
              <div className="relative rounded-[40px] overflow-hidden aspect-[9/14] min-h-[400px] bg-zinc-50">
                <img
                  src={activeDysfunctionImage}
                  alt={cards?.ed?.title}
                  /* Dynamically toggles object alignment based on the locale */
                  className={`w-full h-full object-cover ${
                    locale === 'ar' ? 'object-center' : 'object-right'
                  }`}
                />
                {/* Precision Matte Frosted Glass Overlay */}
                <div className="absolute inset-x-4 bottom-4 backdrop-blur-2xl bg-white/25 border border-white/50 rounded-[32px] p-6 text-black shadow-lg flex flex-col items-start">
                  <h3 className="text-2xl tracking-tight mb-2 text-slate-900">
                    {cards?.ed?.title}
                  </h3>
                  <p className="text-sm text-slate-800 font-medium mb-5 leading-normal">
                    {cards?.ed?.description}
                  </p>
                  <button
                    type="button"
                    className="w-full py-3 px-5 text-sm font-medium rounded-full transition-colors duration-200 bg-black text-white! hover:bg-[var(--color-accent)] hover:text-white! active:bg-[var(--color-accent)] active:text-white! focus-visible:outline-black"
                  >
                    {cards?.ed?.cta}
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Indicator Navigation Dots */}
          <div className="flex items-center justify-center gap-2 mt-2">
            {[0, 1, 2].map(idx => (
              <span
                key={idx}
                className={`h-2 rounded-full transition-all duration-300 ${activeIndex === idx ? 'w-4 bg-black' : 'w-2 bg-neutral-300'}`}
              />
            ))}
          </div>
        </div>

        {/* ─── DESKTOP ASYMMETRICAL GRID LAYOUT ─── */}
        <div className={`hidden md:flex flex-col gap-6 ${inView ? 'in-view' : ''}`}>
          {/* Top Row Grid Matrix */}
          <div className="grid grid-cols-2 gap-6">
            {/* Card: Premature Ejaculation */}
            <div
              className="treatment-grid-card-reveal relative rounded-[40px] overflow-hidden aspect-[1.12/1] bg-amber-50"
              style={{'--stagger': 0}}
            >
              <img
                src={`/images/${brand}/sexualhealth/discreet1.png`}
                alt={cards?.pe?.title}
                className="w-full h-full object-cover object-[center_15%]"
              />

              {/* Desktop Premium Glass Plank */}
              <div className="absolute inset-x-5 bottom-5 backdrop-blur-3xl bg-white/25 border border-white/50 rounded-[28px] p-6 text-black shadow-md flex flex-col justify-between items-start">
                <div>
                  <h3 className="text-2xl tracking-tight mb-1 text-slate-900">
                    {cards?.pe?.title}
                  </h3>
                  <p className="text-[13px] text-slate-800 font-semibold mb-4">
                    {cards?.pe?.description}
                  </p>
                </div>
                <Button variant="secondary" className="px-5 py-2.5 rounded-full">
                  {cards?.pe?.cta}
                </Button>
              </div>
            </div>

            {/* Card: Performance Anxiety */}
            <div
              className="treatment-grid-card-reveal relative rounded-[40px] overflow-hidden aspect-[1.12/1] bg-slate-50"
              style={{'--stagger': 1}}
            >
              <img
                src={`/images/${brand}/sexualhealth/discreet2.png`}
                alt={cards?.pa?.title}
                className="w-full h-full object-cover"
              />

              {/* Desktop Premium Glass Plank */}
              <div className="absolute inset-x-5 bottom-5 backdrop-blur-3xl bg-white/25 border border-white/50 rounded-[28px] p-6 text-black shadow-md flex flex-col justify-between items-start">
                <div>
                  <h3 className="text-2xl tracking-tight mb-1 text-slate-900">
                    {cards?.pa?.title}
                  </h3>
                  <p className="text-[13px] text-slate-800 font-semibold mb-4">
                    {cards?.pa?.description}
                  </p>
                </div>
                <Button variant="secondary" className="px-5 py-2.5 rounded-full">
                  {cards?.pa?.cta}
                </Button>
              </div>
            </div>
          </div>

          {/* Bottom Full Width Horizontal Layout Frame */}
          <div
            className="treatment-grid-card-reveal relative w-full rounded-[40px] overflow-hidden min-h-[400px] lg:min-h-[540px] flex items-end"
            style={{'--stagger': 2}}
          >
            {/* Full Bleed Background Image */}
            <div className="absolute inset-0 w-full h-full z-0">
              <img
                src={activeDysfunctionImage}
                alt={cards?.ed?.title}
                className="w-full h-full object-cover object-bottom"
              />
            </div>

            {/* Left/Right Copy Framework (Z-10 keeps this container layered on top of background image) */}
            <div
              className={`p-12 lg:p-16 max-w-md relative z-10 flex flex-col h-full ${
                isRtl ? 'text-right' : 'text-left'
              }`}
            >
              <h3 className="text-3xl tracking-tight text-slate-900 mb-2 w-full">
                {cards?.ed?.title}
              </h3>
              <p className="text-[15px] text-slate-600 font-normal leading-relaxed mb-6 w-full">
                {cards?.ed?.description}
              </p>
              <Button variant="secondary" className="px-6 py-3.5 rounded-full self-start">
                {cards?.ed?.cta}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
