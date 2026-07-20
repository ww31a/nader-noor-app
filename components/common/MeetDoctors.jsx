'use client'

import React from 'react'
import {Button} from '@/components/ui/button'
import {localizedPath} from '@/lib/i18n/routing'

function DoctorCard({doctor, themeColor}) {
  return (
    <div className="shrink-0 w-[380px] rounded-[20px] border border-black/8 bg-[#FAFAFA] p-6 text-center">
      {/* Updated Avatar Frame Wrapper */}
      <div
        className="size-28 rounded-full mx-auto mb-5 overflow-hidden relative shadow-sm"
        style={{backgroundColor: themeColor ? `${themeColor}33` : 'var(--color-accent-soft)'}}
      >
        {doctor.image ? (
          <img
            src={doctor.image}
            alt={doctor.name}
            className="w-full h-full object-cover object-top pointer-events-none select-none"
          />
        ) : (
          /* Initials placeholder container block fallback if image is omitted */
          <div className="w-full h-full flex items-center justify-center text-slate-400 font-bold text-xl uppercase">
            {doctor.name?.substring(4, 6) || 'DR'}
          </div>
        )}
      </div>

      <p className="text-base font-bold leading-snug">{doctor.name}</p>
      <p className="text-sm text-black/50 mt-1.5">{doctor.specialty}</p>

      {doctor.scfhs ? (
        <span
          className="inline-block mt-3 px-3 py-1 rounded-full text-xs font-medium"
          style={{
            backgroundColor: '#A0C8FF33',
            color: themeColor ?? 'var(--color-accent)',
          }}
        >
          SCFHS #{doctor.scfhs}
        </span>
      ) : null}
    </div>
  )
}

function DoctorRow({doctors, reverse = false, themeColor}) {
  // Loop array track entries safely to allow infinite css translation loops
  const repeated = [...doctors, ...doctors, ...doctors]
  return (
    /* Force dir="ltr" here so animation translation offsets behave exactly the same way in Arabic mode */
    <div className="overflow-hidden w-full marquee-mask" dir="ltr">
      <div
        className="flex gap-4 w-max"
        style={{
          animation: `marquee ${reverse ? '40s' : '30s'} linear infinite ${reverse ? 'reverse' : 'normal'}`,
        }}
      >
        {repeated.map((doctor, index) => (
          <div key={`${doctor.name}-${index}`} dir="auto">
            <DoctorCard doctor={doctor} themeColor={themeColor} />
          </div>
        ))}
      </div>
    </div>
  )
}

export function MeetDoctors({section, locale, themeColor, icon}) {
  if (!section || !section.items) return null

  // FIXED: If we are on mobile, use all unique items inside a single carousel track
  // Desktop splits the unique items equally into Row 1 and Row 2 so no names duplicate.
  const half = Math.ceil(section.items.length / 2)
  const row1 = section.items.slice(0, half)
  const row2 = section.items.slice(half)

  return (
    <section className="py-20 sm:py-28">
      {/* Heading Group */}
      <div className="container-page text-center mb-12">
        <div className="inline-flex items-center gap-2 mb-4">
          {icon ? (
            <span className="text-base leading-none">{icon}</span>
          ) : (
            <span
              className="size-3 rounded-sm rotate-6"
              style={{backgroundColor: themeColor ?? 'var(--color-accent)'}}
            />
          )}
          <span className="text-sm text-black/50">{section.label}</span>
        </div>
        <h2 className="text-4xl sm:text-5xl lg:text-6xl">
          {section.title?.before}{' '}
          <span className="font-display" style={{color: themeColor ?? 'var(--color-accent)'}}>
            {section.title?.accent}
          </span>
        </h2>
        <div className="mt-8">
          <Button href={localizedPath('/appointments', locale)} variant="secondary">
            {section.cta}
          </Button>
        </div>
      </div>

      {/* Endless Marquee Stream Track Components */}
      <div className="flex flex-col gap-4 overflow-hidden w-full">
        {/* MOBILE ONLY MARQUEE TRACK (Contains all unique items sequentially) */}
        <div className="lg:hidden">
          <DoctorRow doctors={section.items} themeColor={themeColor} />
        </div>

        {/* DESKTOP ONLY MARQUEE TRACKS (Split into distinct arrays to prevent duplicates) */}
        <div className="hidden lg:flex flex-col gap-4 w-full">
          <DoctorRow doctors={row1} themeColor={themeColor} />
          <DoctorRow doctors={row2} reverse themeColor={themeColor} />
        </div>
      </div>
    </section>
  )
}
