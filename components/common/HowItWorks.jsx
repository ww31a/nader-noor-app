'use client'

import React from 'react'
import {Button} from '@/components/ui/button'
import {localizedPath} from '@/lib/i18n/routing'
import Image from 'next/image'

function VerticalConnector({stagger}) {
  return (
    <div
      className="absolute left-0 rtl:right-0 rtl:left-auto w-9 top-9 bottom-0 flex justify-center md:hidden z-0 pointer-events-none connector-v"
      style={{'--stagger': stagger}}
    >
      <svg className="w-4 h-full overflow-visible" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="arrowhead-v" markerWidth="10" markerHeight="10" refX="4" refY="3" orient="90">
            <path
              d="M1 1L4 3L1 5"
              stroke="#000"
              strokeOpacity="0.15"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </marker>
        </defs>
        <line
          x1="2"
          y1="12"
          x2="2"
          y2="calc(100% - 14px)"
          stroke="#000"
          strokeOpacity="0.15"
          strokeWidth="1.5"
          strokeDasharray="3 3"
          markerEnd="url(#arrowhead-v)"
        />
      </svg>
    </div>
  )
}

function StepBadge({number}) {
  return (
    <div className="inline-flex size-9 items-center justify-center rounded-full bg-[var(--theme-accent)] text-white text-sm shadow-sm shrink-0 z-10 relative step-badge-pop">
      {number}
    </div>
  )
}

function StepVideo({src, className}) {
  const videoRef = React.useRef(null)
  const [inView, setInView] = React.useState(false)

  React.useEffect(() => {
    const el = videoRef.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          observer.disconnect()
        }
      },
      {rootMargin: '0px 0px -20% 0px', threshold: 0.4}
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  React.useEffect(() => {
    if (inView && videoRef.current) {
      videoRef.current.playbackRate = 0.6
      videoRef.current.play().catch(() => {})
    }
  }, [inView])

  return <video ref={videoRef} src={src} muted playsInline preload="auto" className={className} />
}

export function HowItWorks({steps, locale, cta, themeColor = '#D8B0A8', customIcon}) {
  const sectionRef = React.useRef(null)
  const [inView, setInView] = React.useState(false)

  React.useEffect(() => {
    const el = sectionRef.current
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

  if (!steps || !steps.items) return null

  const itemCount = steps.items.length

  const gridConfig =
    {
      3: 'md:grid-cols-3',
      4: 'md:grid-cols-4',
      5: 'md:grid-cols-5',
    }[itemCount] || 'md:grid-cols-3'

  return (
    <section
      ref={sectionRef}
      className={`py-20 sm:py-24 bg-white ${inView ? 'in-view' : ''}`}
      style={{'--theme-accent': themeColor}}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 mb-3">
            {customIcon && (
              <div className="flex items-center justify-center shrink-0">{customIcon}</div>
            )}
            <span className="text-sm font-semibold text-slate-800 tracking-normal">
              {steps.label}
            </span>
          </div>

          <h2 className="text-5xl sm:text-6xl tracking-tight text-slate-900">
            <span className="font-normal">{steps.title?.before}</span>{' '}
            <span className="font-display text-[var(--theme-accent)] tracking-tight">
              {steps.title?.accent}
            </span>{' '}
            {steps.title?.after && (
              <span className="font-display font-medium text-slate-900 tracking-tight">
                {steps.title.after}
              </span>
            )}
          </h2>
        </div>

        <div
          className={`flex flex-col md:grid ${gridConfig} gap-10 md:gap-6 items-stretch relative`}
        >
          {steps.items.map((step, index) => {
            const fitType = step.imageFit === 'cover' ? 'object-cover' : 'object-contain'
            const paddingClass = step.imageFit === 'cover' ? 'p-0' : 'p-6 sm:p-8'

            return (
              <div
                key={step.number || index}
                className="flex flex-col relative step-item"
                style={{minWidth: 0, '--stagger': index}}
              >
                {index < steps.items.length - 1 && <VerticalConnector stagger={index} />}

                <div className="mb-5 relative w-full">
                  <div className="grid grid-cols-[36px_1fr] md:flex md:flex-col items-start md:items-center gap-4 md:gap-0 w-full">
                    <div className="flex justify-center md:relative z-10">
                      <StepBadge number={step.number} />
                    </div>

                    <div className="flex flex-col pt-0.5 md:pt-0 md:items-center md:text-center md:min-h-[110px]">
                      <h3 className="text-xl md:text-[17px] text-slate-900 md:mt-4 tracking-tight leading-tight">
                        {step.title}
                      </h3>
                      <p className="text-xs sm:text-[13px] text-slate-500 mt-2 max-w-sm md:max-w-[200px] leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>

                  {index < steps.items.length - 1 && (
                    <div
                      className="hidden md:block absolute top-[18px] start-[calc(50%+24px)] w-[calc(100%-48px)] z-0 pointer-events-none connector-h"
                      style={{'--stagger': index}}
                    >
                      <svg
                        className="w-full h-4 overflow-visible rtl:-scale-x-100"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <defs>
                          <marker
                            id="arrowhead-h"
                            markerWidth="8"
                            markerHeight="8"
                            refX="6"
                            refY="4"
                            orient="auto"
                          >
                            <path
                              d="M1 1L5 4L1 7"
                              stroke="#000"
                              strokeOpacity="0.12"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </marker>
                        </defs>
                        <circle cx="2" cy="8" r="2" fill="#000" fillOpacity="0.12" />
                        <line
                          x1="8"
                          y1="8"
                          x2="calc(100% - 8px)"
                          y2="8"
                          stroke="#000"
                          strokeOpacity="0.12"
                          strokeWidth="1.5"
                          strokeDasharray="3 3"
                          markerEnd="url(#arrowhead-h)"
                        />
                      </svg>
                    </div>
                  )}
                </div>

                <div className="pl-[52px] rtl:pl-0 rtl:pr-[52px] md:pl-0 rtl:md:pr-0 w-full mt-auto">
                  <div
                    className={`rounded-[32px] bg-[#f5f7fa] overflow-hidden relative aspect-[1/1] w-full shadow-[inset_0_0_1px_rgba(0,0,0,0.05)] ${paddingClass}`}
                  >
                    {step.video ? (
                      <StepVideo
                        src={step.video}
                        className={`w-full h-full ${fitType} transition-transform duration-300`}
                      />
                    ) : (
                      step.image && (
                        <Image
                          src={step.image}
                          alt={step.title}
                          fill
                          className={`w-full h-full ${fitType} transition-transform duration-300`}
                          sizes="(max-width: 768px) 100vw, 33vw"
                        />
                      )
                    )}
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        <div className="mt-16 flex justify-center px-4">
          <Button href={localizedPath('/assessment', locale)} variant="secondary">
            {cta}
          </Button>
        </div>
      </div>
    </section>
  )
}
