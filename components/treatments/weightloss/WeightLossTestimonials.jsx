'use client'
import React, {useState} from 'react'
import Image from 'next/image'

export function WeightLossTestimonials({section, slides, brand}) {
  const [activeIndex, setActiveIndex] = useState(0)

  const icon = brand === 'noor' ? '/images/icons/step-pink.svg' : '/images/icons/step-blue.svg'

  if (!section || !section.items || section.items.length === 0) return null

  const currentItem = section.items[activeIndex]
  const currentSlide = slides?.[activeIndex]

  const handlePrev = () => {
    setActiveIndex(prev => (prev === 0 ? section.items.length - 1 : prev - 1))
  }

  const handleNext = () => {
    setActiveIndex(prev => (prev === section.items.length - 1 ? 0 : prev + 1))
  }

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="container-page">
        <div className="text-center mb-12 flex flex-col items-center">
          <div className="inline-flex items-center gap-2 mb-4">
            <img src={icon} alt="" className="size-5" />
            <span className="text-xs sm:text-sm font-semibold text-slate-800">{section.label}</span>
          </div>

          <h2 className="text-4xl sm:text-5xl tracking-tight text-slate-900 max-w-2xl leading-[1.15]">
            {section.title?.before}{' '}
            <span className="font-display font-medium text-[var(--color-accent)]">
              {section.title?.accent}
            </span>{' '}
            <span className="font-body">{section.title?.after}</span>
          </h2>
        </div>

        <div className="max-w-5xl mx-auto flex items-center gap-4 relative">
          <button
            onClick={handlePrev}
            className="hidden md:flex w-10 h-10 items-center justify-center rounded-full bg-slate-100 border border-slate-200 hover:bg-slate-200 text-slate-700 transition shrink-0 rtl:rotate-180"
            aria-label="Previous testimonial"
          >
            <span className="text-sm font-body">←</span>
          </button>

          <div
            className="flex-1 rounded-[40px] p-6 sm:p-10 md:p-12 bg-white"
            style={{borderColor: '#DFDFDF', borderWidth: '1px'}}
          >
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch">
              <div className="grid grid-cols-2 gap-3 order-3 md:order-1 md:col-span-6 py-2">
                {currentSlide ? (
                  <>
                    <div className="relative aspect-[2/4] rounded-2xl overflow-hidden bg-slate-50">
                      <Image
                        src={currentSlide.before}
                        alt="Before"
                        fill
                        sizes="(min-width: 768px) 25vw, 50vw"
                        className="object-cover"
                      />
                    </div>
                    <div className="relative aspect-[2/4] rounded-2xl overflow-hidden bg-slate-50">
                      <Image
                        src={currentSlide.after}
                        alt="After"
                        fill
                        sizes="(min-width: 768px) 25vw, 50vw"
                        className="object-cover"
                      />
                    </div>
                  </>
                ) : (
                  <>
                    <div className="aspect-[3/4] bg-slate-100 rounded-2xl" />
                    <div className="aspect-[3/4] bg-slate-100 rounded-2xl" />
                  </>
                )}
              </div>

              <div className="flex flex-col order-1 md:order-2 md:col-span-6 min-h-[240px] md:min-h-[340px] justify-between py-2">
                <div>
                  <div className="flex items-center gap-0.5 mb-5 text-slate-300">
                    {Array.from({length: currentItem.rating || 5}).map((_, i) => (
                      <svg key={i} className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>

                  <p className="text-sm sm:text-base md:text-[16px] text-slate-700 font-normal leading-relaxed text-balance mb-6">
                    &ldquo;{currentItem.text}&rdquo;
                  </p>
                </div>

                <div className="flex items-center gap-3 mt-auto pt-4">
                  <div className="w-10 h-10 rounded-full border border-slate-100 bg-slate-100 overflow-hidden shrink-0 relative flex items-center justify-center">
                    {currentSlide?.after ? (
                      <Image
                        src={`/images/${brand}/landing/livelongerdoctor.jpg`}
                        alt=""
                        fill
                        sizes="(min-width: 768px) 25vw, 50vw"
                        className="object-contain"
                      />
                    ) : (
                      <div className="w-full h-full bg-slate-300 animate-pulse" />
                    )}
                  </div>
                  <div className="flex flex-col">
                    <span className="text-sm font-bold text-slate-900 tracking-tight">
                      {currentItem.name}
                    </span>
                    <span className="text-xs text-slate-400 font-normal">{currentItem.meta}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <button
            onClick={handleNext}
            className="hidden md:flex w-10 h-10 items-center justify-center rounded-full bg-slate-100 border border-slate-200 hover:bg-slate-200 text-slate-700 transition shrink-0 rtl:rotate-180"
            aria-label="Next testimonial"
          >
            <span className="text-sm font-body">→</span>
          </button>
        </div>

        <div className="flex items-center justify-center gap-4 mt-6 md:hidden">
          <button
            onClick={handlePrev}
            className="w-11 h-11 flex items-center justify-center rounded-full bg-slate-100 text-slate-700 active:scale-95 transition rtl:rotate-180"
          >
            ←
          </button>
          <button
            onClick={handleNext}
            className="w-11 h-11 flex items-center justify-center rounded-full bg-slate-100 text-slate-700 active:scale-95 transition rtl:rotate-180"
          >
            →
          </button>
        </div>
      </div>
    </section>
  )
}
