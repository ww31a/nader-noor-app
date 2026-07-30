'use client'

import React from 'react'
import Image from 'next/image'
import {Button} from '@/components/ui/button'
import {cn} from '@/lib/utils'
import {localizedPath} from '@/lib/i18n/routing'
import {FiArrowUpRight} from 'react-icons/fi'

function SectionLabel({label, icon}) {
  return (
    <div className="inline-flex items-center gap-2 mb-4">
      <img src={icon} alt="" className="size-5 shrink-0" />
      <span className="text-sm font-semibold text-slate-600/80">{label}</span>
    </div>
  )
}

function useCountUp(target, inView, duration = 1400) {
  const [value, setValue] = React.useState(0)

  React.useEffect(() => {
    if (!inView) return
    let start = null
    let raf

    const easeOutExpo = t => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t))

    const tick = timestamp => {
      if (start === null) start = timestamp
      const progress = Math.min((timestamp - start) / duration, 1)
      setValue(Math.round(easeOutExpo(progress) * target))
      if (progress < 1) raf = requestAnimationFrame(tick)
    }

    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, target, duration])

  return value
}

function Sparkline({tone = 'white'}) {
  const stroke = tone === 'yellow' ? '#E8F55A' : 'rgba(255,255,255,0.85)'
  return (
    <svg viewBox="0 0 60 24" className="w-14 h-6" fill="none" aria-hidden="true">
      <path
        d="M2 20 L14 10 L22 16 L34 4 L44 12 L58 2"
        stroke={stroke}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function KagiChart({gradientId, inView, stagger = 0}) {
  return (
    <svg viewBox="0 0 60 24" className="w-14 h-6" fill="none" aria-hidden="true">
      <defs>
        <linearGradient
          id={gradientId}
          x1="0"
          y1="24"
          x2="60"
          y2="0"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#F3FF1E" />
        </linearGradient>
      </defs>
      <path
        d="M2 20 L2 12 L14 12 L14 16 L24 16 L24 6 L34 6 L34 14 L46 14 L46 4 L58 4"
        stroke={`url(#${gradientId})`}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        pathLength="1"
        style={{
          strokeDasharray: 1,
          strokeDashoffset: inView ? 0 : 1,
          transition: `stroke-dashoffset 1.1s cubic-bezier(0.16, 1, 0.3, 1) ${stagger * 200 + 200}ms`,
        }}
      />
    </svg>
  )
}

export function TreatmentSpotlight({spotlight, locale, brand}) {
  const isRtl = locale === 'ar'
  const track = spotlight.track

  // 1. Observer for top two cards animation
  const topCardsRef = React.useRef(null)
  const [cardsInView, setCardsInView] = React.useState(false)

  React.useEffect(() => {
    const el = topCardsRef.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setCardsInView(true)
          observer.disconnect()
        }
      },
      {threshold: 0.25}
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  // 2. Observers for bottom section elements
  const activityRef = React.useRef(null)
  const [inView, setInView] = React.useState(false)

  React.useEffect(() => {
    const el = activityRef.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          observer.disconnect()
        }
      },
      {threshold: 0.3}
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const monthCardRef = React.useRef(null)
  const [monthInView, setMonthInView] = React.useState(false)

  React.useEffect(() => {
    const el = monthCardRef.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setMonthInView(true)
          observer.disconnect()
        }
      },
      {threshold: 0.3}
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const monthCount = useCountUp(3894, monthInView)

  return (
    <section className="py-20 sm:py-28 px-4" dir={isRtl ? 'rtl' : 'ltr'}>
      <div
        className="w-full max-w-7xl mx-auto rounded-[48px] border border-[#DFDFDF] p-6 sm:p-12 lg:p-16 relative overflow-hidden shadow-sm"
        style={{background: 'var(--color-spotlight-gradient)'}}
      >
        <div className="text-center mb-12 sm:mb-16 relative z-10">
          <SectionLabel label={spotlight.label || 'Weight Loss'} icon={spotlight.icon} />
          <h2 className="text-3xl sm:text-5xl lg:text-[54px] tracking-tight leading-[1.15] max-w-4xl mx-auto text-black">
            {spotlight.title.before}{' '}
            <span className="font-display font-normal text-[var(--color-accent)] inline-block mx-1">
              {spotlight.title.accent}
            </span>{' '}
            {spotlight.title.after}
          </h2>
        </div>

        <div
          ref={topCardsRef}
          className={`grid gap-6 sm:grid-cols-2 relative z-20 mb-16 ${
            cardsInView ? 'in-view' : ''
          }`}
        >
          {spotlight.cards.slice(0, 2).map((card, index) => (
            <div
              key={index}
              style={{'--stagger': index}}
              className={`treatment-grid-card-reveal relative overflow-hidden rounded-[32px] p-8 sm:p-10 flex flex-col justify-end min-h-[500px] ${
                card.dark
                  ? 'bg-black/40 border border-white/10'
                  : 'bg-white border border-[#DFDFDF]'
              } backdrop-blur-md transition-transform duration-300 hover:-translate-y-1`}
            >
              <div className="absolute inset-0 z-0 select-none pointer-events-none opacity-90 transition-transform duration-700 ease-out hover:scale-105">
                {card.dark ? (
                  <Image
                    src={`/images/${brand}/landing/iphone-back.png`}
                    alt="Habit layout tracking backdrop"
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                  />
                ) : (
                  <Image
                    src={`/images/${brand}/landing/weightloss-pen1.png`}
                    alt="Weightloss injection medical treatment pen"
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                  />
                )}
              </div>

              <div className="relative z-10 mt-auto flex flex-col items-start text-left rtl:text-right">
                {card.rating && (
                  <span
                    className={cn(
                      'mb-4 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs text-black font-medium',
                      brand === 'noor' ? 'bg-[var(--color-secondary)]' : 'bg-[#E8F55A]'
                    )}
                  >
                    {card.rating}
                  </span>
                )}
                <h3
                  className={`text-2xl tracking-tight leading-snug mb-5 max-w-[80%] font-medium ${
                    card.dark ? 'text-white' : 'text-black'
                  }`}
                >
                  {card.title}
                </h3>
                <Button
                  href={localizedPath('/assessment', locale)}
                  variant={card.dark ? 'primary' : 'secondary'}
                  className="rounded-full px-6 py-2.5 text-sm"
                >
                  {card.cta}
                </Button>
              </div>
            </div>
          ))}
        </div>

        <div className="grid gap-12 lg:grid-cols-12 lg:items-center relative z-10 pt-4">
          <div className="lg:col-span-5 flex flex-col items-start text-left rtl:text-right">
            <h3 className="text-3xl tracking-tight text-white sm:text-4xl lg:text-[42px] leading-[1.15] font-medium">
              {track.title.before}{' '}
              <span
                className={cn(
                  'font-display font-normal inline-block mx-1',
                  isRtl ? 'text-white' : 'text-[var(--color-hero-accent-text)]'
                )}
              >
                {track.title.accent}
              </span>
            </h3>
            <p className="mt-5 text-base text-white/70 leading-relaxed max-w-sm font-normal">
              {track.description}
            </p>
            <div className="mt-8">
              <Button href={localizedPath('/assessment', locale)} variant="secondary">
                {track.cta}
              </Button>
            </div>
          </div>

          <div className="lg:col-span-7 relative h-[460px] sm:h-[560px] lg:h-[600px] w-full flex items-center justify-center lg:justify-end select-none">
            <div
              ref={monthCardRef}
              className={cn(
                'absolute -top-5 sm:top-12 z-0 w-[190px] sm:w-[260px] rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 p-3 sm:p-5 shadow-2xl pointer-events-none text-left rtl:text-right',
                isRtl ? 'right-2 sm:right-0' : 'left-2 sm:left-0'
              )}
            >
              <span className="text-[15px] text-white block font-medium">
                {track.monthTracking.label}
              </span>
              <div className="flex items-baseline gap-1 sm:gap-1.5 mt-1 sm:mt-2">
                <img src="/images/icons/running.svg" alt="" />
                <span className="text-lg sm:text-2xl text-white tracking-tight font-medium tabular-nums">
                  {monthCount.toLocaleString()}
                </span>
                <span className="text-[10px] sm:text-xs text-white/70">
                  {track.monthTracking.unit}
                </span>
                <span
                  className={cn(
                    'text-[9px] sm:text-[10px] text-white bg-[var(--color-accent)] px-1 sm:px-1.5 py-0.5 rounded-full font-medium flex items-center gap-0.5',
                    isRtl ? 'mr-1 sm:mr-2' : 'ml-1 sm:ml-2'
                  )}
                >
                  <FiArrowUpRight />
                  {track.monthTracking.change}
                </span>
              </div>
              <p className="mt-2 sm:mt-4 text-[10px] sm:text-[11px] text-white/60 leading-snug font-normal line-clamp-2 sm:line-clamp-none">
                {track.monthTracking.recommendation}
              </p>
              <div className="mt-2 sm:mt-3 flex items-center gap-1.5 sm:gap-2">
                <span className="size-5 sm:size-6 rounded-full bg-white/10 flex items-center justify-center text-white text-xs">
                  ◐
                </span>
                <span className="size-5 sm:size-6 rounded-full bg-white/10 flex items-center justify-center text-white text-xs">
                  ✎
                </span>
              </div>
            </div>

            <div
              ref={activityRef}
              className={cn(
                'absolute hidden sm:block bottom-16 sm:bottom-20 z-0 w-[190px] sm:w-[240px] rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 p-3 sm:p-4 shadow-2xl pointer-events-none text-left rtl:text-right',
                isRtl ? 'right-4 sm:right-10' : 'left-4 sm:left-10 lg:-left-10'
              )}
            >
              <div className="space-y-2 sm:space-y-3 text-[11px] sm:text-xs">
                {track.activities.map((activity, i) => (
                  <div key={activity.label}>
                    <div className="flex justify-between items-center text-white/80">
                      <div>
                        <span className="block font-medium truncate max-w-[80px] sm:max-w-none">
                          {activity.label}
                        </span>
                        <span className="block text-[9px] sm:text-[10px] text-white/50 font-normal">
                          {activity.status}
                        </span>
                      </div>
                      {activity.time ? (
                        <div className="flex items-center gap-1 sm:gap-2 shrink-0">
                          <KagiChart gradientId={`kagi-${i}`} inView={inView} stagger={i} />
                          <span className="font-mono text-white/90 text-[10px] sm:text-[11px]">
                            {activity.time}
                          </span>
                        </div>
                      ) : null}
                    </div>
                    {i < track.activities.length - 1 && (
                      <div className="w-full h-px bg-white/10 mt-2 sm:mt-3" />
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div
              className={cn(
                'sm:left-30 md:left-20 lg:left-15 relative z-20 w-[260px] sm:w-[300px] lg:w-[320px] h-full flex items-end justify-center pointer-events-none',
                isRtl ? 'lg:-ml-4' : 'lg:mr-12'
              )}
            >
              <div className="relative w-full h-[90%] z-10 translate-y-20">
                <Image
                  src={`/images/${brand}/landing/iphone-front.png`}
                  alt="Patient mobile app track interface presentation mockup"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-contain object-bottom"
                  priority
                />
              </div>

              <div
                className={cn(
                  'absolute inset-x-0 bottom-0 h-[82%] z-20 transform',
                  brand === 'nader' ? 'scale-200 -translate-y-40' : 'translate-y-35'
                )}
              >
                <Image
                  src={`/images/${brand}/landing/access-person.png`}
                  alt="Doctor supervisor support portrait asset"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-contain object-bottom pointer-events-none select-none"
                  priority
                />
              </div>

              <a
                href={localizedPath('/assessment', locale)}
                className={cn(
                  'absolute bottom-6 z-40 inline-flex items-center gap-3 rounded-full bg-white p-1 px-2 sm:px-2 sm:py-1 shadow-xl hover:-translate-y-0.5 transition-transform pointer-events-auto max-w-[200px] text-left rtl:text-right',
                  isRtl ? 'left-[-45px]' : 'left-30'
                )}
              >
                <div
                  className="relative flex items-center justify-center size-8 sm:size-9 rounded-full shrink-0 p-[3px]"
                  style={{
                    background:
                      'conic-gradient(from 135deg, var(--color-accent) 0deg, var(--color-accent) 70deg, #e5e7eb 120deg)',
                  }}
                >
                  <span className="flex size-full items-center justify-center rounded-full bg-white">
                    <img src="/images/icons/dumbell.svg" alt="" className="size-4" />
                  </span>
                </div>
                <span className="text-xs sm:text-sm text-slate-900 font-medium">
                  {track.assessmentCta}
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
