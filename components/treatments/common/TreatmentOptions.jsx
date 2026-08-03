'use client'

import React, {useEffect, useState} from 'react'

function SegmentedBar({activeIndex, themeColor}) {
  return (
    <div className="flex items-center gap-1.5 w-24 mb-5">
      {[0, 1, 2].map(i => (
        <div
          key={i}
          className={`h-[3px] flex-1 rounded-full transition-all duration-300 ${
            i === activeIndex ? 'opacity-100' : 'bg-slate-200 opacity-60'
          }`}
          style={i === activeIndex ? {backgroundColor: themeColor} : {}}
        />
      ))}
    </div>
  )
}

function StatBadge({badge, index, brand = 'nader', themeColor}) {
  if (!badge) return null

  // Determine dynamic icon path based on index
  const iconSrc =
    index === 0
      ? `/images/${brand}/sexualhealth/arrow.svg`
      : index === 1
        ? `/images/icons/watch.svg`
        : index === 2
          ? `/images/${brand}/sexualhealth/graph.svg`
          : badge.icon

  // Calculate explicit background color based on brand and index
  const getBadgeBg = () => {
    if (index === 1) {
      // Middle card explicit brand color fallback if CSS variable isn't active
      return brand === 'noor' ? 'var(--color-accent)' : 'var(--color-accent)'
    }
    return brand === 'noor' ? '#FFDFD0' : '#BFDEEE'
  }

  const bg = getBadgeBg()
  const valueColor = badge.valueColor ?? '#0F172A'
  const labelColor = badge.labelColor ?? '#475569'

  return (
    <div
      className="inline-flex items-center gap-3 rounded-[20px] px-5 py-2.5 border border-white/60 shadow-sm backdrop-blur-md transition-transform duration-300"
      style={{backgroundColor: bg}}
    >
      {iconSrc && <img src={iconSrc} alt="" className="w-5 h-5 object-contain shrink-0" />}
      <div className="flex flex-col leading-tight text-left">
        <span className="text-base font-bold tracking-tight" style={{color: valueColor}}>
          {badge.value}
        </span>
        <span
          className="text-[10px] uppercase tracking-wider font-semibold mt-0.5"
          style={{color: labelColor}}
        >
          {badge.label}
        </span>
      </div>
    </div>
  )
}

function DefaultCard({item, index, brand, themeColor, imageConfig, showBar = true}) {
  const config = imageConfig?.[index] || {}
  const isFullBleed = config.variant === 'fullbleed'

  return (
    <div className="relative rounded-[32px] overflow-hidden min-h-[480px] sm:min-h-[500px] md:min-h-[440px] lg:min-h-[490px] p-6 flex flex-col justify-between shadow-[0_4px_20px_rgba(0,0,0,0.015)] border border-slate-100 bg-white group">
      {/* Dynamic Visual Content Box Layer */}
      {isFullBleed ? (
        // Full bleed rendering for portraits/photography
        <div className="absolute inset-0 w-full h-full z-0 select-none pointer-events-none">
          <img
            src={config.src}
            alt={item.title}
            className="w-full h-full object-cover object-center"
          />
        </div>
      ) : (
        // Contained layout rendering for product mockups with auto-scaling bounds
        <div className="absolute inset-x-0 top-24 bottom-32 z-0 flex items-center justify-center p-4 overflow-hidden select-none pointer-events-none">
          <img
            src={config.src}
            alt={item.title}
            className="w-auto h-full max-h-full max-w-[90%] object-contain transition-transform duration-500 group-hover:scale-105"
          />
        </div>
      )}

      {/* Top Floating Badges */}
      <div className="relative z-10 flex flex-col items-center w-full">
        {showBar && <SegmentedBar activeIndex={index} themeColor={themeColor} />}
        {item.badge && (
          <div className="w-full flex justify-center mt-0.5">
            <StatBadge
              badge={item.badge}
              index={index}
              brand={brand}
              themeColor={item.badge.color ?? themeColor}
            />
          </div>
        )}
      </div>

      {/* Bottom Floating Copy Block */}
      <div className="relative z-10 text-center w-full mt-auto bg-white/80 backdrop-blur-md rounded-2xl p-4 border border-white/50 shadow-sm md:p-3 lg:p-4">
        <h3 className="text-sm sm:text-base font-bold text-slate-900 tracking-tight mb-1 leading-tight">
          {item.title}
        </h3>
        <p className="text-[11px] sm:text-xs text-slate-500 leading-relaxed font-normal max-w-[220px] mx-auto">
          {item.description}
        </p>
      </div>
    </div>
  )
}

export function TreatmentOptions({
  section,
  brand = 'nader',
  themeColor = '#56A2CD',
  colorStops,
  gradientDirection,
  showBar,
  imageConfig,
}) {
  const [isMobile, setIsMobile] = useState(false)
  const gridRef = React.useRef(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)')
    setIsMobile(mq.matches)
    const handler = e => setIsMobile(e.matches)
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [])

  useEffect(() => {
    const el = gridRef.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          requestAnimationFrame(() => {
            requestAnimationFrame(() => setInView(true))
          })
          observer.disconnect()
        }
      },
      {threshold: 0.2, rootMargin: '0px 0px -10% 0px'}
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  if (!section?.items) return null

  const direction = isMobile ? 'to top' : (gradientDirection ?? 'to top right')
  const stops = colorStops ?? `${themeColor}22 0%, rgba(255,255,255,0) 60%`
  const background = `linear-gradient(${direction}, ${stops})`

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
      <div
        className="max-w-6xl mx-auto rounded-[40px] p-6 sm:p-12 lg:p-16 relative overflow-hidden border shadow-sm"
        style={{
          borderColor: '#EAEAEA',
          borderWidth: '1px',
          background,
        }}
      >
        <div
          className="absolute inset-0 opacity-[0.04] pointer-events-none"
          style={{
            backgroundImage: 'radial-gradient(#000 1px, transparent 1px)',
            backgroundSize: '20px 20px',
          }}
        />

        <div className="text-center mb-12 sm:mb-16 relative z-10">
          <h2 className="text-4xl sm:text-5xl text-slate-950 flex flex-col items-center gap-1">
            <span className="font-display font-medium tracking-tight" style={{color: themeColor}}>
              {section.title?.accent}
            </span>
            <span className="font-display tracking-tight mt-1 text-slate-900">
              {section.title?.after}
            </span>
          </h2>
        </div>

        <div
          ref={gridRef}
          className={`grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6 relative z-10 items-stretch ${inView ? 'in-view' : ''}`}
        >
          {section.items.map((item, index) => (
            <div key={index} className="treatment-card" style={{'--stagger': index}}>
              <DefaultCard
                item={item}
                index={index}
                brand={brand}
                themeColor={themeColor}
                imageConfig={imageConfig}
                showBar={showBar}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
