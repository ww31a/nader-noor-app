'use client'

import {useState} from 'react'
import Link from 'next/link'
import {Button} from '@/components/ui/button'
import {localizedPath} from '@/lib/i18n/routing'

export function FAQSection({section, locale, labelIcon, accentColor = 'text-[#FF4000]'}) {
  const [openKey, setOpenKey] = useState('0-0')

  const toggleAccordion = key => {
    setOpenKey(openKey === key ? null : key)
  }

  if (!section) return null

  return (
    <section className="px-4 sm:px-6 py-16 max-w-5xl mx-auto w-full bg-white">
      {/* Top Header Section */}
      <div className="text-center mb-16 flex flex-col items-center">
        <div className="inline-flex items-center gap-2 mb-4">
          {labelIcon ? (
            <div className="shrink-0 flex items-center justify-center">{labelIcon}</div>
          ) : (
            <div
              className="w-5 h-5 rounded-md shrink-0 shadow-sm flex items-center justify-center relative overflow-hidden"
              style={{background: 'linear-gradient(135deg, #FF4000 0%, #FFDFD0 100%)'}}
            >
              <div className="w-1.5 h-1.5 rounded-full bg-white" />
            </div>
          )}
          <span className="text-xs sm:text-sm font-semibold text-slate-800 tracking-tight">
            {section.label}
          </span>
        </div>

        <h2 className="text-4xl  sm:text-[56px] tracking-tight text-slate-900 leading-[1.1]">
          {section.title?.before}{' '}
          <span className={`font-serif font-normal ${accentColor}`}>{section.title?.accent}</span>
        </h2>
      </div>

      {/* Main Grid Container Block */}
      <div className="space-y-12">
        {section.categories?.map((category, catIdx) => (
          <div
            key={category.id || catIdx}
            className="flex flex-col md:grid md:grid-cols-[200px_1fr] lg:grid-cols-[100px_1fr] gap-4 md:gap-8 items-start"
          >
            {/* Sidebar Left Category Label */}
            <h3 className="text-base  text-slate-800 pt-3 md:sticky md:top-6">{category.name}</h3>

            {/* Accordion Group Stack (Right Side Column) */}
            <div className="w-full flex flex-col gap-3">
              {category.items?.map((item, itemIdx) => {
                const currentKey = `${catIdx}-${itemIdx}`
                const isOpen = openKey === currentKey

                return (
                  <div
                    key={itemIdx}
                    className={`rounded-[24px] border transition-all duration-300 ease-in-out ${
                      isOpen
                        ? 'bg-[#F8F9FA] border-slate-200'
                        : 'bg-white border-slate-100 hover:border-slate-200'
                    }`}
                  >
                    <button
                      onClick={() => toggleAccordion(currentKey)}
                      className="w-full flex items-center justify-between gap-4 px-6 py-5 sm:px-8 text-left focus:outline-none group cursor-pointer"
                    >
                      <span className="text-base sm:text-lg  text-slate-900 tracking-tight">
                        {item.question}
                      </span>

                      {/* Expand / Close Indicator Icon Button */}
                      <span
                        className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 transition-all duration-200 ${
                          isOpen
                            ? 'bg-black text-white'
                            : 'bg-white text-slate-400 group-hover:text-slate-600'
                        }`}
                      >
                        {isOpen ? (
                          <svg className="w-2.5 h-2.5" fill="none" viewBox="0 0 10 10">
                            <path
                              d="M1 1L9 9M9 1L1 9"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                            />
                          </svg>
                        ) : (
                          <svg className="w-3 h-3" fill="none" viewBox="0 0 12 12">
                            <path
                              d="M6 1V11M1 6H11"
                              stroke="currentColor"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                            />
                          </svg>
                        )}
                      </span>
                    </button>

                    {/* Expandable Answers Container Wrapper */}
                    <div
                      className={`grid transition-all duration-300 ease-in-out text-slate-600 text-[14px] sm:text-base leading-relaxed ${
                        isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="px-6 pb-6 pt-1 sm:px-8 max-w-[92%] space-y-4 font-normal text-slate-500 whitespace-pre-line">
                          {item.answer}
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        ))}

        {/* Bottom Action Banner Row 
          Placed using the exact same grid layout architecture so that it slots perfectly 
          under the right column and leaves the category side layout free of content
        */}
        <div className="flex flex-col md:grid md:grid-cols-[100px_1fr] lg:grid-cols-[100px_1fr] gap-4 md:gap-8 items-center pt-4">
          {/* Transparent Spacer Item to match the category headers width footprint */}
          <div className="hidden md:block" />

          {/* Shorter, precise width matching layout banner block */}
          <div className="w-full relative rounded-[24px] border border-slate-100 bg-white p-6 sm:p-8 flex flex-col sm:flex-row gap-6 items-center justify-between overflow-hidden shadow-sm">
            {/* Ambient Background Glow Radial Mask Effect */}
            <div
              className="absolute right-0 bottom-0 w-[340px] h-[100%] rounded-full blur-[40px] opacity-70 pointer-events-none mix-blend-multiply"
              style={{
                background:
                  'radial-gradient(circle at bottom right, #8EBEFF 0%, rgba(142,190,255,0.2) 50%, rgba(255,255,255,0) 100%)',
              }}
            />

            <p className="relative z-10 text-base sm:text-lg  text-slate-900 text-center sm:text-left tracking-tight">
              {section.more?.text}
            </p>

            <Button
              asChild
              variant="secondary"
              size="sm"
              className="relative z-10 rounded-full bg-black hover:opacity-90 text-white font-semibold px-6 py-3 text-xs h-11 shadow-sm self-stretch sm:self-auto transition-transform active:scale-[0.98] cursor-pointer"
            >
              <Link href={localizedPath('/faq', locale)}>{section.more?.cta}</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
