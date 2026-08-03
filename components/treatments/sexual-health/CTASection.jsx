'use client'

import React, {useEffect, useRef, useState} from 'react'
import Link from 'next/link'
import Image from 'next/image'
import {Button} from '@/components/ui/button'
import {localizedPath} from '@/lib/i18n/routing'

export function CTASection({data, locale, brand = 'nader'}) {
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

  if (!data) return null

  const labelIcon =
    brand === 'noor' ? '/images/icons/step-pink.svg' : '/images/icons/step-orange.svg'

  return (
    <section
      ref={sectionRef}
      className={`py-12 md:py-20 bg-white ${inView ? 'in-view' : ''}`}
      dir={isRtl ? 'rtl' : 'ltr'}
    >
      <div className="container-page px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6 items-stretch">
          {/* Left Text/Action Card */}
          <div
            className="treatment-grid-card-reveal rounded-[32px] md:rounded-[40px] p-8 sm:p-12 lg:p-16 flex flex-col justify-center bg-[#FAFAFA]"
            style={{
              borderColor: '#EAEAEA',
              borderWidth: '1px',
              '--stagger': 0,
            }}
          >
            {/* Tag Badge */}
            <div className="inline-flex items-center gap-2 mb-6 self-start">
              <img src={labelIcon} alt="" className="size-5" />
              <span className="text-xs sm:text-sm font-semibold text-slate-800 tracking-tight">
                {data.label}
              </span>
            </div>

            {/* Main Headline */}
            <h2 className="text-[34px] sm:text-[44px] md:text-[48px] tracking-tight text-slate-900 leading-[1.15] mb-5">
              {data.title?.normal}{' '}
              <span className="font-display text-[#FF4000] block md:inline">
                {data.title?.accent}
              </span>
            </h2>

            {/* Description Subtext */}
            <p className="text-[14px] sm:text-[15px] text-slate-500 font-normal leading-relaxed mb-8 max-w-sm">
              {data.description}
            </p>

            {/* Action Call Button */}
            <Button
              asChild
              variant="secondary"
              size="lg"
              className="w-full sm:w-auto self-start text-center"
            >
              <Link href={localizedPath('/assessment', locale)}>{data.buttonText}</Link>
            </Button>
          </div>

          {/* Right Media Card */}
          <div
            className="treatment-grid-card-reveal rounded-[32px] md:rounded-[40px] overflow-hidden relative h-[380px] sm:h-[460px] md:h-auto min-h-[600px]"
            style={{'--stagger': 1}}
          >
            <Image
              src={
                locale === 'ar'
                  ? `/images/${brand}/sexualhealth/lastcta_ar.png`
                  : `/images/${brand}/sexualhealth/lastcta.png`
              }
              alt="Health Vitality Care"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover object-top select-none z-0"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
