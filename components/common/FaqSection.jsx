'use client'

import {useState} from 'react'
import Link from 'next/link'
import {Button} from '@/components/ui/button'
import {localizedPath} from '@/lib/i18n/routing'

export function FAQSection({
  section,
  locale,
  accentColor = 'text-[var(--color-accent)]', // Default accent light blue from image
  badgeIcon,
}) {
  const [openIndex, setOpenIndex] = useState(0) // First item opened by default like the mockup

  const toggleAccordion = index => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section className="px-4 sm:px-6 py-16 max-w-4xl mx-auto w-full">
      {/* Top Header */}
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-2 mb-5">
          <img src={badgeIcon} alt="sectionicon" className="size-5 shrink-0" aria-hidden="true" />
          <span className="text-sm text-black/60">{section.label}</span>
        </div>
        <h2 className="text-4xl sm:text-5xl lg:text-6xl tracking-tight text-[#111827]">
          {section.title.before}{' '}
          <span className={`font-display font-medium ${accentColor}`}>{section.title.accent}</span>
        </h2>
      </div>

      {/* Accordion List */}
      <div className="flex flex-col gap-4 mb-4">
        {section.items.map((item, index) => {
          const isOpen = openIndex === index
          return (
            <div
              key={index}
              className={`rounded-[20px] border transition-all duration-300 ease-in-out ${
                isOpen
                  ? 'bg-[#fbfbfb] border-black/10 shadow-sm'
                  : 'bg-white border-black/5 hover:border-black/10'
              }`}
            >
              <button
                onClick={() => toggleAccordion(index)}
                className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left rtl:text-right focus:outline-none"
              >
                <span className="text-lg font-medium text-black tracking-tight">
                  {item.question}
                </span>

                {/* SVG Expand / Collapse Icon Container */}
                <span
                  className={`${isOpen ? 'size-6' : 'size-4'} shrink-0 flex items-center justify-center select-none pointer-events-none`}
                >
                  <img
                    src={isOpen ? '/images/icons/faq_cross.svg' : '/images/icons/faq_plus.svg'}
                    alt={isOpen ? 'Close' : 'Open'}
                    className="w-full h-full object-contain"
                  />
                </span>
              </button>

              {/* Dynamic Expandable Panel */}
              <div
                className={`grid transition-all duration-300 ease-in-out text-black/60 text-sm leading-relaxed ${
                  isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                }`}
              >
                <div className="overflow-hidden">
                  <p className="px-6 pb-6 pt-1 text-left rtl:text-right">{item.answer}</p>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Bottom Static Banner */}
      <div className="relative rounded-[20px] border border-black/5 bg-white p-6 flex flex-col sm:flex-row gap-4 items-center justify-between overflow-hidden shadow-sm">
        {/* The Design-Accurate Background Glow */}
        <div
          className="absolute right-20 -bottom-35 w-[320px] h-[220px] rounded-full blur-[40px] opacity-70 pointer-events-none mix-blend-multiply"
          style={{
            background: 'radial-gradient(circle, var(--color-accent) 0%, rgba(255,255,255,0) 70%)',
          }}
        />

        {/* Content Layer (Forced relative & z-10 to stay crisp above the blur background) */}
        <p className="relative z-10 text-base text-black text-center sm:text-left rtl:sm:text-right tracking-tight">
          {section.more.text}
        </p>

        <Button asChild variant="secondary" size="sm" className="relative z-10">
          <Link href={localizedPath('/faqs', locale)}>{section.more.cta}</Link>
        </Button>
      </div>
    </section>
  )
}
