'use client'

import React from 'react'
import Image from 'next/image'

export function TrustTrustpilotBanner({section, locale = 'en', brand = 'nader'}) {
  // If the translation key hasn't loaded yet, return null to prevent crashing
  if (!section) return null

  const isAr = locale === 'ar'
  const safeBrand = typeof brand === 'string' ? brand.toLowerCase() : 'nader'

  // Dynamically resolve brand icon paths
  const featureIcons = [
    `/images/${safeBrand}/common/icons/medalstar.svg`, // SFDA
    `/images/${safeBrand}/common/icons/stethoscope.svg`, // Doctors
    `/images/${safeBrand}/landing/icons/Box.svg`, // Discreet Shipping
  ]

  return (
    <section className="relative w-full bg-white px-6 py-12 md:px-12" dir={isAr ? 'rtl' : 'ltr'}>
      {/* Container Box */}
      <div className="relative mx-auto px-4 sm:px-8 py-10 max-w-8xl">
        {/* Border Stroke Wrapper */}
        <div className="absolute inset-0 rounded-t-[32px] border border-b-0 border-gray-200/80 [mask-image:linear-gradient(to_bottom,white_40%,transparent_100%)] pointer-events-none" />

        {/* Grid Content */}
        <div className="relative grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 items-center">
          {/* Trustpilot Column */}
          <div className="flex flex-col items-center lg:items-start gap-2 text-center lg:text-left">
            <div className="flex items-center gap-1.5 font-bold text-2xl tracking-tight text-slate-900">
              <span className="text-[#00b67a] text-3xl">★</span> Trustpilot
            </div>
            <div className="flex items-center gap-2">
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <span
                    key={i}
                    className="bg-[#00b67a] text-white text-[10px] p-0.5 font-bold rounded-sm"
                  >
                    ★
                  </span>
                ))}
              </div>
              <span className="text-xs font-semibold text-slate-500">{section.ratingText}</span>
            </div>
          </div>

          {/* Feature Columns */}
          {section.features?.map((feature, idx) => (
            <div
              key={idx}
              className="flex items-center gap-4 w-full max-w-[320px] lg:max-w-none mx-auto lg:mx-0 text-start"
            >
              {/* Icon Frame */}
              <div className="flex-shrink-0 w-8 h-8 flex items-center justify-center">
                {featureIcons[idx] && (
                  <Image
                    src={featureIcons[idx]}
                    alt={feature.title || 'Feature icon'}
                    width={40}
                    height={40}
                    className="w-8 h-8 object-contain"
                  />
                )}
              </div>

              {/* Text Frame */}
              <div className="flex flex-col justify-center">
                <h4 className="font-bold text-slate-900 text-sm md:text-base leading-snug">
                  {feature.title}
                </h4>
                <p className="text-xs md:text-sm text-slate-500 mt-1 leading-normal">
                  {feature.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
