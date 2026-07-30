'use client'

import {useState, useRef, useEffect} from 'react'
import {Button} from '@/components/ui/button'
import {TextField} from '@/components/ui/text-field'

function useCountUp(target, inView, duration = 1200) {
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!inView) return
    let start = null
    let raf

    const tick = timestamp => {
      if (start === null) start = timestamp
      const progress = Math.min((timestamp - start) / duration, 1)
      setValue(Math.round(progress * target))
      if (progress < 1) raf = requestAnimationFrame(tick)
    }

    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, target, duration])

  return value
}

export function LeadMagnetSection({section, locale, brand = 'nader'}) {
  const [email, setEmail] = useState('')
  const cardRef = useRef(null)
  const [inView, setInView] = useState(false)

  // IntersectionObserver to kick off count-up on scroll
  useEffect(() => {
    const el = cardRef.current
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

  const workoutCount = useCountUp(42, inView)
  const sleepCount = useCountUp(36, inView)
  const dietCount = useCountUp(20, inView)

  const handleSubmit = e => {
    e.preventDefault()
    console.log('Submitted email:', email)
  }

  // ─── BRAND CONFIG MATRIX ───
  const isNoor = brand === 'noor'

  const config = {
    textColor: 'text-[var(--color-accent)]',
    blobColor: isNoor ? '#FACAD9' : '#8EBEFF',
    dietColor: isNoor ? '#9A3B5A' : '#56A2CD',
    imagePath: `/images/${brand}/landing/iphonecta.png`,
    sectionIcon: section.icon,
  }

  return (
    <section className="px-4 sm:px-6 py-12 w-full max-w-[1400px] mx-auto relative overflow-hidden">
      {/* ─── BACKGROUND GRADIENT BLOB ─── */}
      <div
        className="absolute left-1/2 bottom-[-100px] -translate-x-1/2 w-[500px] h-[300px] rounded-full blur-[80px] opacity-60 pointer-events-none mix-blend-multiply z-0"
        style={{
          background: `radial-gradient(circle, ${config.blobColor} 0%, rgba(255,255,255,0) 70%)`,
        }}
      />

      {/* ─── CARDS CONTAINER ─── */}
      <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
        {/* Left Side: Form Content Panel */}
        <div className="rounded-[32px] bg-white border border-black/[0.03] p-8 sm:p-10 md:p-10 lg:p-16 flex flex-col justify-between items-start min-h-[480px] md:min-h-[520px] shadow-[0_4px_30px_rgba(0,0,0,0.01)]">
          {/* Top Label & Headers */}
          <div className="w-full">
            <div className="inline-flex items-center gap-2 mb-6">
              <img src={config.sectionIcon} alt="" className="size-5 shrink-0" />{' '}
              <span className="text-sm text-black/50 tracking-tight">{section.label}</span>
            </div>

            <h2 className="text-4xl sm:text-5xl md:text-[42px] lg:text-[56px] leading-[1.1] tracking-tight text-[#111827] mb-6 max-w-[540px]">
              <span className={`font-display font-medium ${config.textColor}`}>
                {section.title.accent}
              </span>{' '}
              {section.title.after}
            </h2>

            <p className="text-base sm:text-lg text-black/50 font-normal max-w-[460px] leading-relaxed mb-10">
              {section.description}
            </p>
          </div>

          {/* Form Processing Box */}
          <form onSubmit={handleSubmit} className="w-full max-w-[480px] flex flex-col gap-3">
            <TextField
              type="email"
              name="email"
              placeholder={section.form.placeholder}
              value={email}
              onChange={e => setEmail(e.target?.value || '')}
              required
              className="[&>input]:border-black/10 [&>input]:text-black [&>input]:placeholder:text-black/30 [&>input]:min-h-[60px] [&>input]:px-6 [&>input]:text-base [&>input]:bg-gray-50/50 focus:[&>input]:border-black focus:[&>input]:bg-white"
            />

            <Button type="submit" variant="secondary" className="w-full min-h-[60px]">
              {section.form.submit}
            </Button>
          </form>
        </div>

        {/* Right Side: Media Asset Container */}
        <div className="rounded-[32px] bg-[#ebebeb] relative overflow-hidden min-h-[460px] md:min-h-[520px] md:h-auto shadow-[0_4px_30px_rgba(0,0,0,0.01)]">
          <img
            src={config.imagePath}
            alt="iphone-cta"
            className="absolute inset-0 w-full h-full object-cover object-top z-0 select-none pointer-events-none"
          />

          {/* ─── FLOATING SKILLS BOARD CARD ─── */}
          <div
            ref={cardRef}
            className="h-[250px] absolute bottom-6 left-5 right-5 sm:bottom-8 sm:left-8 sm:right-auto sm:w-[320px] md:w-[300px] lg:w-[360px] rounded-[28px] border border-white/10 p-5 sm:p-6 backdrop-blur-xl z-10 shadow-2xl select-none text-white"
            style={{backgroundColor: 'rgba(0, 0, 0, 0.20)'}}
          >
            <div className="flex items-start justify-between mb-1">
              <div>
                <h4 className="text-sm font-medium text-white/75 tracking-tight">
                  {section.skillsBoard?.title}{' '}
                  <span className="text-xs text-white/40 font-normal">
                    {section.skillsBoard?.titleSuffix}
                  </span>
                </h4>
                <p className="text-3xl font-bold tracking-tight mt-1">2.80%</p>
              </div>
              <span className="text-white/60 text-lg cursor-pointer hover:text-white">•••</span>
            </div>

            {/* Three-column bar indicators */}
            <div className="mt-6 md:mt-8 grid grid-cols-3 gap-3">
              <span className="text-[11px] text-white/70 whitespace-nowrap">
                {section.skillsBoard?.workout}
              </span>
              <span className="text-[11px] text-white/70 whitespace-nowrap">
                {section.skillsBoard?.sleep}
              </span>
              <span className="text-[11px] text-white/70 whitespace-nowrap">
                {section.skillsBoard?.diet}
              </span>

              <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{
                    width: '100%',
                    background:
                      'linear-gradient(90deg, #1495FA 0%, #72DDF5 25%, #C0EDDC 50%, #F3BC74 75%, #FF4000 100%)',
                  }}
                />
              </div>
              <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{width: '100%', background: '#FF4000'}}
                />
              </div>
              <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{width: '100%', background: config.dietColor}}
                />
              </div>
            </div>

            {/* Legend row with count-up values */}
            <div className="mt-5 md:mt-6 grid grid-cols-3 gap-3">
              <div className="flex items-center gap-1.5">
                <span className="size-1.5 rounded-full bg-[#72DDF5]" />
                <span className="text-sm font-medium text-white tabular-nums">{workoutCount}%</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="size-1.5 rounded-full bg-[#FF4000]" />
                <span className="text-sm font-medium text-white tabular-nums">{sleepCount}%</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span
                  className="size-1.5 rounded-full"
                  style={{backgroundColor: config.dietColor}}
                />
                <span className="text-sm font-medium text-white tabular-nums">{dietCount}%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
