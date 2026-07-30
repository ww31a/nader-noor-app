'use client'

import React, {useEffect, useRef, useState} from 'react'
import { Button } from '@/components/ui/button'

export function WeightLossTreatmentsSection({ section, locale, imagePaths }) {
  const [activeSlide, setActiveSlide] = useState(0)
  const [inView, setInView] = useState(false)
  const carouselRef = useRef(null)
  const isRtl = locale === 'ar'

  useEffect(() => {
    const el = carouselRef.current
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

  const { badge, titlePrefix, titleHighlight1, titleHighlight2, titleSuffix, cards } = section

  const cardsArray = [cards?.healthRisks, cards?.breakCycle, cards?.scienceBacked].filter(Boolean)

  const handleScroll = e => {
    const container = e.currentTarget
    const scrollPosition = container.scrollLeft
    const slideWidth = container.offsetWidth

    const newIndex = Math.round(scrollPosition / slideWidth)
    if (newIndex !== activeSlide) {
      setActiveSlide(newIndex)
    }
  }

  return (
    <section className="w-full bg-white px-4 py-16 md:px-8 lg:px-12" dir={isRtl ? 'rtl' : 'ltr'}>
      <div className="mx-auto max-w-7xl">
        {/* Header Section */}
        <div className="mb-12 flex flex-col items-center text-center">
          <div className="mb-4 flex items-center gap-2 rounded-full px-3 py-1 text-xs font-bold">
            <img 
                src="/images/landing/icons/step-blue.svg" 
                alt="" 
                className="size-5 shrink-0" 
              />
            {badge}
          </div>
          <h2 className="max-w-4xl text-3xl font-normal tracking-tight text-slate-900 sm:text-4xl lg:text-5xl lg:leading-[1.15]">
            {titlePrefix}{' '}
            <span className="font-serif text-[var(--color-accent)] font-medium">
              {titleHighlight1}
            </span>
            <br className="hidden sm:inline" />{' '}
            <span className="font-serif text-[var(--color-accent)] font-medium">
              {titleHighlight2}
            </span>{' '}
            {titleSuffix}
          </h2>
        </div>

        {/* Layout Container */}
        <div
          ref={carouselRef}
          onScroll={handleScroll}
          className={`flex w-full gap-6 overflow-x-auto pb-6 snap-x snap-mandatory scrollbar-none md:grid md:grid-cols-2 md:overflow-x-visible md:pb-0 ${inView ? 'in-view' : ''}`}
        >
          {/* Card 1: Responsive Layout */}
          {cardsArray[0] && (
            <div
              className="treatment-grid-card-reveal relative min-w-[90vw] sm:min-w-[500px] md:min-w-0 md:col-span-2 overflow-hidden rounded-[40px] border border-[#EAEAEA] min-h-[520px] md:min-h-[460px] flex flex-col justify-end p-6 md:flex-row md:items-center md:justify-start md:p-16 snap-center group"
              style={{'--stagger': 0}}
            >
              {/* Full Bleed Background Image using native <picture> element */}
              <div className="absolute inset-0 w-full h-full z-0 select-none pointer-events-none">
                {imagePaths?.card1 ? (
                  <picture className="w-full h-full">
                    <source
                      media="(max-width: 768px)"
                      srcSet={imagePaths.card1.mobile}
                    />
                    <img
                      src={imagePaths.card1.desktop}
                      alt={cardsArray[0].title}
                      className="w-full h-full object-cover object-bottom-right"
                    />
                  </picture>
                ) : (
                  <div className="w-full h-full bg-slate-100 animate-pulse" />
                )}
              </div>

              <div
                className={`relative z-10 w-full bg-white/40 backdrop-blur-xl rounded-3xl p-6 sm:p-8 border border-white/20 shadow-lg md:shadow-none md:border-0 md:bg-transparent md:backdrop-blur-none md:p-0 md:rounded-none md:max-w-sm flex flex-col justify-center md:my-auto ${
                  isRtl ? 'ml-auto text-right md:text-right' : 'mr-auto text-left md:text-left'
                }`}
              >
                <h3 className="text-2xl md:text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl leading-tight">
                  {cardsArray[0].title}
                </h3>
                <p className="mt-2 md:mt-4 text-xs sm:text-[13px] md:text-[14px] sm:text-[15px] leading-relaxed text-slate-700 font-medium md:text-slate-500 md:font-normal">
                  {cardsArray[0].description}
                </p>
                <div className="mt-6 md:mt-8">
                  <Button 
                    variant="secondary" 
                    className="md:border-0 rounded-full"
                  >
                    {cardsArray[0].cta}
                  </Button>
                </div>
              </div>
            </div>
          )}

          {/* Card 2: Background + Floating Glass Card */}
          {cardsArray[1] && (
            <div
              className="treatment-grid-card-reveal relative min-w-[90vw] sm:min-w-[500px] md:min-w-0 overflow-hidden rounded-[40px] min-h-[520px] flex flex-col justify-end p-6 snap-center group"
              style={{'--stagger': 1}}
            >
              {/* Background Image */}
              <div className="absolute inset-0 w-full h-full z-0 transition-transform duration-700 group-hover:scale-105 select-none pointer-events-none">
                {imagePaths?.card2 ? (
                  <img
                    src={imagePaths.card2}
                    alt={cardsArray[1].title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-slate-100 animate-pulse" />
                )}
              </div>

              {/* Content Card */}
              <div className="relative z-10 w-full bg-white/40 backdrop-blur-xl rounded-3xl p-6 sm:p-8 border border-white/20 shadow-lg">
                <h3 className="text-2xl font-bold text-slate-900 tracking-tight">
                  {cardsArray[1].title}
                </h3>
                <p className="mt-2 text-xs sm:text-[13px] leading-relaxed text-slate-700 font-medium">
                  {cardsArray[1].description}
                </p>
                <div className="mt-6">
                  <Button
                    variant="secondary"
                    className="rounded-full px-6 py-3.5 text-xs font-semibold w-full sm:w-auto"
                  >
                    {cardsArray[1].cta}
                  </Button>
                </div>
              </div>
            </div>
          )}

          {/* Card 3: Background + Floating Glass Card */}
          {cardsArray[2] && (
            <div
              className="treatment-grid-card-reveal relative min-w-[90vw] sm:min-w-[500px] md:min-w-0 overflow-hidden rounded-[40px] min-h-[520px] flex flex-col justify-end p-6 snap-center group"
              style={{'--stagger': 2}}
            >
              {/* Background Image */}
              <div className="absolute inset-0 w-full h-full z-0 transition-transform duration-700 group-hover:scale-105 select-none pointer-events-none">
                {imagePaths?.card3 ? (
                  <img
                    src={imagePaths.card3}
                    alt={cardsArray[2].title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-slate-100 animate-pulse" />
                )}
              </div>

              {/* Content Card */}
              <div className="relative z-10 w-full bg-white/40 backdrop-blur-xl rounded-3xl p-6 sm:p-8 border border-white/20 shadow-lg">
                <h3 className="text-2xl font-bold text-slate-900 tracking-tight">
                  {cardsArray[2].title}
                </h3>
                <p className="mt-2 text-xs sm:text-[13px] leading-relaxed text-slate-700 font-medium">
                  {cardsArray[2].description}
                </p>
                <div className="mt-6">
                  <Button
                    variant="secondary"
                    className="rounded-full px-6 py-3.5 text-xs font-semibold w-full sm:w-auto"
                  >
                    {cardsArray[2].cta}
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Carousel Page Indicators */}
        <div className="flex justify-center gap-2 mt-6 md:hidden">
          {cardsArray.map((_, index) => (
            <span
              key={index}
              className={`h-2 rounded-full transition-all duration-300 ${
                activeSlide === index ? 'w-5 bg-slate-950' : 'w-2 bg-slate-300'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
