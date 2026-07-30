'use client'

import React from 'react'
import {Button} from '@/components/ui/button'
import {localizedPath} from '@/lib/i18n/routing'

function MessageCard({message, brand}) {
  return (
    <div className="rounded-[24px] bg-black/20 p-5 shadow-[0_8px_30px_rgb(0,0,0,0.03)] border border-white/40 max-w-[270px]">
      <div className="flex items-center gap-2 mb-3">
        <div className="size-10 shrink-0 rounded-full overflow-hidden bg-slate-100">
          <img
            src={`/images/${brand}/landing/livelongerdoctor.jpg`}
            alt="Dr. Omar"
            className="w-full h-full object-cover"
          />
        </div>
        <span className="rounded-full bg-black/40 px-2.5 py-1 text-[10px] font-semibold text-white">
          {message.sender}
        </span>
      </div>
      <p className="text-[11px] text-white leading-relaxed font-normal">{message.text}</p>
    </div>
  )
}

function WeightCard({
  brand,
  weight = {
    label: 'Weight Management',
    value: '76 kgs',
    change: '↓16%',
    description: 'Stay on track with real-time health insights and measurable progress.',
  },
  inView,
  delay = 0,
}) {
  // Brand aware color accent for the trend indicator & graph line
  const accentColor = '#E8F55A'

  return (
    <div className="rounded-[28px] bg-black/20 p-6 border border-white/40 w-[280px] text-white flex flex-col justify-between min-h-[260px] select-none pointer-events-none">
      {/* 1. Header with Dark Badge */}
      <div className="flex justify-start mb-1">
        <span className="inline-block bg-black/40 text-white text-xs font-medium px-4 py-1.5 rounded-full tracking-wide">
          {weight.label}
        </span>
      </div>

      {/* 2. Weight Value & Trend */}
      <div className="flex items-baseline justify-between mt-2">
        <span className="text-4xl font-light tracking-tight text-white">{weight.value}</span>
        <span
          className="text-sm font-semibold flex items-center gap-0.5"
          style={{color: accentColor}}
        >
          {weight.change}
        </span>
      </div>

      {/* 3. Smooth SVG Bezier Chart Graphic with Animated Stroke */}
      <div className="h-16 w-full my-4 relative flex items-center">
        <svg viewBox="0 0 240 60" className="w-full h-full" fill="none" aria-hidden="true">
          {/* Horizontal Grid lines */}
          <line x1="0" y1="5" x2="240" y2="5" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
          <line x1="0" y1="30" x2="240" y2="30" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
          <line x1="0" y1="55" x2="240" y2="55" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />

          {/* Custom Trendline Path with Drawing Transition */}
          <path
            d="M 2,5 
               C 30,5 45,35 70,42 
               C 95,48 115,58 140,52 
               C 175,44 200,48 238,58"
            stroke={accentColor}
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            pathLength="1"
            style={{
              strokeDasharray: 1,
              strokeDashoffset: inView ? 0 : 1,
              transition: `stroke-dashoffset 2.1s cubic-bezier(0.16, 1, 0.3, 1) ${delay + 250}ms`,
            }}
          />
        </svg>
      </div>

      {/* 4. Description Text Block */}
      <p className="text-[11px] sm:text-xs text-white/90 leading-relaxed tracking-tight">
        {weight.description}
      </p>
    </div>
  )
}

function ProtocolCard({protocol, brand}) {
  const highlightBorderColor =
    brand === 'noor' ? 'border-[var(--color-secondary)]' : 'border-[#F4FF6F]'

  const bottleSrc =
    brand === 'noor'
      ? `/images/noor/landing/sexualhealthbottle.png`
      : `/images/nader/landing/livelongerpills.png`

  return (
    <div className="rounded-[24px] bg-black/30 p-5 shadow-[0_8px_30px_rgb(0,0,0,0.03)] border border-white/40 w-[270px]">
      <div className="flex gap-4 items-center">
        {/* Tall, constrained bottle container fitting perfectly within the original width */}
        <div className="w-[65px] h-[120px] shrink-0 flex items-center justify-center select-none pointer-events-none">
          <img
            src={bottleSrc}
            alt="Product"
            className="w-full h-full object-cover drop-shadow-md scale"
          />
        </div>

        <div className="flex-1 min-w-0">
          <p className="text-xs font-bold text-white mb-1">{protocol.title}</p>
          <div className="flex gap-3 mb-2 pb-1.5">
            {protocol.tabs.map((tab, i) => (
              <span
                key={tab}
                className={`text-[10px] font-bold pb-0.5 ${i === 0 ? `border-b-2 ${highlightBorderColor} text-white` : 'text-white'}`}
              >
                {tab}
              </span>
            ))}
          </div>
          <div className="space-y-0.5 mb-2">
            <p className="text-[10px] font-medium text-white">{protocol.status}</p>
            <p className="text-[10px] font-medium text-white">{protocol.consistency}</p>
          </div>
          <p className="text-[10px] text-white leading-relaxed">{protocol.description}</p>
        </div>
      </div>
    </div>
  )
}

export function LiveLonger({section, locale, brand}) {
  const cardsRef = React.useRef(null)
  const [inView, setInView] = React.useState(false)

  React.useEffect(() => {
    const el = cardsRef.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          observer.disconnect()
        }
      },
      {rootMargin: '0px 0px -10% 0px', threshold: 0.35}
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  // Dynamic brand spotlight-equivalent gradient
  const gradientStyles =
    brand === 'noor'
      ? {
          backgroundImage:
            'linear-gradient(340deg, #000000 0%, #880E4B 10%, #F3C6DC 50%, #FAFAFA 80%)',
          border: '1px solid #DFDFDF',
        }
      : {
          backgroundImage:
            'linear-gradient(340deg, #000000 0%, #1C4682 10%, #BFDEEE 50%, #FAFAFA 80%)',
          border: '1px solid #DFDFDF',
        }

  return (
    <section className="px-4 sm:px-8 py-16 lg:py-24">
      {/* Outer Card block with dynamic brand gradient */}
      <div
        style={gradientStyles}
        className="relative overflow-hidden rounded-[40px] pt-16 pb-5 sm:pt-24 transition-all duration-300 border-[#DFDFDF]"
      >
        {/* Character image anchor layer */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[290px] sm:w-[380px] lg:w-[420px] aspect-[4/5] z-20 select-none pointer-events-none transform translate-y-2 lg:translate-y-0">
          <img
            src={`/images/${brand}/landing/livelongerperson.png`}
            alt="Character model background anchor"
            className="w-full h-full object-contain object-bottom scale-125 lg:scale-120 origin-bottom"
          />
        </div>

        <div className="container-page relative z-30 pb-4 lg:pb-16">
          {/* Header text content */}
          <div className="text-center mb-2 lg:mb-12">
            <div className="inline-flex items-center gap-2 mb-4">
              <img src={section.icon} alt="" className="size-5 shrink-0" />
              <span className="text-xs font-bold text-slate-600 uppercase tracking-wider">
                {section.label}
              </span>
            </div>
            <h2 className="text-4xl sm:text-5xl lg:text-[54px] leading-[1.1] tracking-tight text-slate-950">
              {section.title.before}
              <br />
              <span className="font-display font-medium text-[var(--color-accent)] block mt-1">
                {section.title.accent}
              </span>
            </h2>
            <div className="mt-6">
              <Button
                href={localizedPath('/assessment', locale)}
                variant="secondary"
                className="rounded-full bg-black text-white hover:opacity-90 px-6 py-2.5 text-sm font-semibold shadow-md relative z-50"
              >
                {section.cta}
              </Button>
            </div>
          </div>

          {/* Cards Interface Container Layout */}
          <div
            ref={cardsRef}
            className={`relative min-h-[350px] lg:min-h-[440px] flex items-center justify-center ${inView ? 'in-view' : ''}`}
          >
            {/* Left Desktop Floating Box */}
            <div
              className="absolute left-0 xl:left-12 top-12 hidden lg:block card-pop"
              style={{'--stagger': 0}}
            >
              <MessageCard message={section.cards.message} brand={brand} />
            </div>

            {/* Right Desktop Floating Stack */}
            <div className="absolute right-0 xl:right-12 -top-20 hidden lg:block space-y-20">
              <div className="card-pop" style={{'--stagger': 1}}>
                <WeightCard
                  weight={section.cards.weight}
                  brand={brand}
                  inView={inView}
                  delay={300}
                />
              </div>
              <div className="card-pop" style={{'--stagger': 2}}>
                <ProtocolCard protocol={section.cards.protocol} brand={brand} />
              </div>
            </div>

            {/* Mobile/Small screen floating absolute layout */}
            <div className="absolute inset-0 lg:hidden w-full h-full min-h-[350px] pointer-events-none z-10">
              {/* Message Card */}
              <div
                className="absolute left-[0px] top-[25%] transform scale-[0.50] origin-left pointer-events-auto card-pop"
                style={{'--stagger': 0}}
              >
                <MessageCard message={section.cards.message} brand={brand} />
              </div>

              {/* Weight Card */}
              <div
                className="absolute right-[0px] top-[5%] transform scale-[0.40] origin-right pointer-events-auto card-pop"
                style={{'--stagger': 1}}
              >
                <WeightCard
                  weight={section.cards.weight}
                  brand={brand}
                  inView={inView}
                  delay={300}
                />
              </div>

              {/* Protocol Card */}
              <div
                className="absolute bottom-1 left-1/2 -translate-x-1/2 sm:left-30 transform scale-[0.58] origin-bottom pointer-events-auto card-pop"
                style={{'--stagger': 2}}
              >
                <ProtocolCard protocol={section.cards.protocol} brand={brand} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
