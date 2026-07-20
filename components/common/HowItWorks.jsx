import {Button} from '@/components/ui/button'
import {localizedPath} from '@/lib/i18n/routing'
import Image from 'next/image' // Swapped to Next.js Image for better rendering controls

function VerticalConnector() {
  return (
    <div className="absolute left-0 rtl:right-0 rtl:left-auto w-9 top-9 bottom-0 flex justify-center lg:hidden z-0 pointer-events-none">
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
    <div className="inline-flex size-9 items-center justify-center rounded-full bg-[var(--theme-accent)] text-white text-sm shadow-sm shrink-0 z-10 relative">
      {number}
    </div>
  )
}

export function HowItWorks({steps, locale, cta, themeColor = '#D8B0A8', customIcon}) {
  if (!steps || !steps.items) return null

  const itemCount = steps.items.length

  const gridConfig =
    {
      3: 'lg:grid-cols-3',
      4: 'lg:grid-cols-4',
      5: 'lg:grid-cols-5',
    }[itemCount] || 'lg:grid-cols-3'

  return (
    <section className="py-20 sm:py-24 bg-white" style={{'--theme-accent': themeColor}}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Header Label */}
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
            <span className="font-body">{steps.title?.before}</span>{' '}
            <span className="font-display font-normal text-[var(--theme-accent)] tracking-tight">
              {steps.title?.accent}
            </span>{' '}
            {steps.title?.after && (
              <span className="font-display font-medium text-slate-900 tracking-tight">
                {steps.title.after}
              </span>
            )}
          </h2>
        </div>

        {/* Dynamic Grid Layout Container */}
        <div
          className={`flex flex-col lg:grid ${gridConfig} gap-10 lg:gap-6 items-stretch relative`}
        >
          {steps.items.map((step, index) => {
            // Check if JSON specifies "cover" vs "contain", default to "contain" for backward compatibility
            const fitType = step.imageFit === 'cover' ? 'object-cover' : 'object-contain'
            // Mockups (contain) look better with inner padding, full-bleed (cover) images shouldn't have any padding
            const paddingClass = step.imageFit === 'cover' ? 'p-0' : 'p-6 sm:p-8'

            return (
              <div
                key={step.number || index}
                className="flex flex-col relative"
                style={{minWidth: 0}}
              >
                {/* Mobile Responsive Vertical Connector Line */}
                {index < steps.items.length - 1 && <VerticalConnector />}

                {/* Header Metrics Row Block */}
                <div className="mb-5 relative w-full">
                  <div className="grid grid-cols-[36px_1fr] lg:flex lg:flex-col items-start lg:items-center gap-4 lg:gap-0 w-full">
                    <div className="flex justify-center lg:relative z-10">
                      <StepBadge number={step.number} />
                    </div>

                    <div className="flex flex-col pt-0.5 lg:pt-0 lg:items-center lg:text-center lg:min-h-[110px]">
                      <h3 className="text-xl lg:text-[17px] text-slate-900 lg:mt-4 tracking-tight leading-tight">
                        {step.title}
                      </h3>
                      <p className="text-xs sm:text-[13px] text-slate-500 mt-2 max-w-sm lg:max-w-[200px] leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>

                  {/* Dynamic Horizontal Connector for Desktops */}
                  {index < steps.items.length - 1 && (
                    <div className="hidden lg:block absolute top-[18px] left-[calc(50%+24px)] rtl:right-[calc(50%+24px)] rtl:left-auto w-[calc(100%-48px)] z-0 pointer-events-none rtl:-scale-x-100">
                      <svg
                        className="w-full h-4 overflow-visible"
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

                {/* Visual Canvas Container Box */}
                <div className="pl-[52px] rtl:pl-0 rtl:pr-[52px] lg:pl-0 rtl:lg:pr-0 w-full mt-auto">
                  <div
                    className={`rounded-[32px] bg-[#f5f7fa] overflow-hidden relative aspect-[1/1] w-full shadow-[inset_0_0_1px_rgba(0,0,0,0.05)] ${paddingClass}`}
                  >
                    {step.image && (
                      <Image
                        src={step.image}
                        alt={step.title}
                        fill
                        className={`w-full h-full ${fitType} transition-transform duration-300`}
                        sizes="(max-width: 1024px) 100vw, 33vw"
                      />
                    )}
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Global Footer Form Button */}
        <div className="mt-16 flex justify-center px-4">
          <Button href={localizedPath('/assessment', locale)} variant="secondary">
            {cta}
          </Button>
        </div>
      </div>
    </section>
  )
}
