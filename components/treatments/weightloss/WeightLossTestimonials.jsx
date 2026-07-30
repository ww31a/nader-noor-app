'use client'
import React, {useState} from 'react'

export function WeightLossTestimonials({section, renderSliderImages}) {
  const [activeIndex, setActiveIndex] = useState(0)

  if (!section || !section.items || section.items.length === 0) return null

  const currentItem = section.items[activeIndex]

  const handlePrev = () => {
    setActiveIndex(prev => (prev === 0 ? section.items.length - 1 : prev - 1))
  }

  const handleNext = () => {
    setActiveIndex(prev => (prev === section.items.length - 1 ? 0 : prev + 1))
  }

  // Safely extract the "After" image element to use as the avatar
  const currentSliderPair = renderSliderImages?.[activeIndex]
  let afterImageElement = null

  if (currentSliderPair) {
    if (Array.isArray(currentSliderPair)) {
      afterImageElement = currentSliderPair[1] // If passed as an array [img1, img2]
    } else if (currentSliderPair.type === React.Fragment || currentSliderPair.props?.children) {
      // If passed as a Fragment (<> <img1/> <img2/> </>)
      const children = React.Children.toArray(currentSliderPair.props.children)
      afterImageElement = children.length > 1 ? children[1] : children[0]
    } else {
      afterImageElement = currentSliderPair
    }
  }

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="container-page">
        {/* Header Block Grouping */}
        <div className="text-center mb-12 flex flex-col items-center">
          <div className="inline-flex items-center gap-2 mb-4">
            <img src="/images/landing/icons/step-blue.svg" alt="" className="size-5" />
            <span className="text-xs sm:text-sm font-semibold text-slate-800">{section.label}</span>
          </div>

          <h2 className="text-4xl sm:text-5xl tracking-tight text-slate-900 max-w-2xl leading-[1.15]">
            {section.title?.before}{' '}
            <span className="font-display font-medium text-[var(--color-accent)]">
              {section.title?.accent}
            </span>{' '}
            <span className="font-sans">{section.title?.after}</span>
          </h2>
        </div>

        {/* Carousel Anchor Track Container wrapper */}
        <div className="max-w-5xl mx-auto flex items-center gap-4 relative">
          {/* Desktop Left Control Arrow Button */}
          <button
            onClick={handlePrev}
            className="hidden md:flex w-10 h-10 items-center justify-center rounded-full bg-slate-100 border border-slate-200 hover:bg-slate-200 text-slate-700 transition shrink-0 rtl:rotate-180"
            aria-label="Previous testimonial"
          >
            <span className="text-sm font-sans">←</span>
          </button>

          {/* Core Feature Testimonial Display Layout Frame */}
          <div
            className="flex-1 rounded-[40px] p-6 sm:p-10 md:p-12 bg-white"
            style={{
              borderColor: '#DFDFDF',
              borderWidth: '1px',
            }}
          >
            {/* Inner layout split with forced vertical stretching alignment */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch">
              {/* Media Block Layout */}
              <div className="grid grid-cols-2 gap-3 order-3 md:order-1 md:col-span-6 h-full py-2">
                {renderSliderImages && renderSliderImages[activeIndex] ? (
                  renderSliderImages[activeIndex]
                ) : (
                  <>
                    <div className="h-full min-h-[300px] bg-slate-100 rounded-2xl relative flex items-end p-3 font-sans text-xs font-semibold text-slate-500">
                      <span className="bg-white px-3 py-1 rounded-full shadow-sm">Before</span>
                    </div>
                    <div className="h-full min-h-[300px] bg-slate-100 rounded-2xl relative flex items-end p-3 font-sans text-xs font-semibold text-slate-500">
                      <span className="bg-white px-3 py-1 rounded-full shadow-sm">After</span>
                    </div>
                  </>
                )}
              </div>

              {/* Text Block Container Layout Parameters */}
              <div className="flex flex-col order-1 md:order-2 md:col-span-6 min-h-[240px] md:min-h-[340px] justify-between py-2">
                <div>
                  {/* Subtle Grey Star Matrix Design Pattern */}
                  <div className="flex items-center gap-0.5 mb-5 text-slate-300">
                    {Array.from({length: currentItem.rating || 5}).map((_, i) => (
                      <svg key={i} className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>

                  {/* Main Quote Frame Text */}
                  <p className="text-sm sm:text-base md:text-[16px] text-slate-700 font-normal leading-relaxed text-balance mb-6">
                    "{currentItem.text}"
                  </p>
                </div>

                {/* Profile Identity Layout Block */}
                <div className="flex items-center gap-3 mt-auto pt-4">
                  {/* Dynamic Scaled Headshot Avatar Circle */}
                  <div className="w-10 h-10 rounded-full border border-slate-100 bg-slate-100 overflow-hidden shrink-0 relative flex items-center justify-center">
                    {afterImageElement &&
                    React.isValidElement(afterImageElement) &&
                    afterImageElement.type !== React.Fragment ? (
                      <div className="absolute inset-0 w-full h-full">
                        {React.cloneElement(afterImageElement, {
                          className:
                            'w-full h-full object-cover object-right-top scale-[3] origin-top',
                        })}
                      </div>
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

          {/* Desktop Right Control Arrow Button */}
          <button
            onClick={handleNext}
            className="hidden md:flex w-10 h-10 items-center justify-center rounded-full bg-slate-100 border border-slate-200 hover:bg-slate-200 text-slate-700 transition shrink-0 rtl:rotate-180"
            aria-label="Next testimonial"
          >
            <span className="text-sm font-sans">→</span>
          </button>
        </div>

        {/* Mobile Control Navigation Toolbar */}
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
