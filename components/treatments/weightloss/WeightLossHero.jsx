'use client'

import {Button} from '@/components/ui/button'

export function WeightLossHero({section, brand = 'nader'}) {
  return (
    <section className="px-4 sm:px-6 py-12 w-full max-w-[1400px] mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        {/* Left Column: Text & Content Information */}
        <div className="flex flex-col items-start w-full">
          {/* Headline Heading */}
          <h1 className="text-2xl sm:text-6xl lg:text-[72px] leading-[1.05] tracking-tight text-[#111827] mb-6 max-w-sm">
            <span className="font-display font-medium text-[var(--color-accent)] block sm:inline">
              {section.title.accent}
            </span>{' '}
            <span className="block sm:inline">{section.title.after}</span>
          </h1>

          {/* Description Paragraph */}
          <p className="text-base sm:text-lg text-black/60 font-normal max-w-[480px] leading-relaxed mb-8">
            {section.description}
          </p>

          {/* Bullet Feature Lists */}
          <ul className="flex flex-col gap-4 mb-10 w-full">
            {section.bullets.map((bullet, idx) => (
              <li
                key={idx}
                className="hero-feature-reveal flex items-start gap-3 text-sm sm:text-base font-medium text-black/70"
                style={{'--stagger': idx}}
              >
                {/* Verified Icon Asset */}
                <img
                  src={`/images/icons/check-barry.svg`}
                  onError={e => {
                    // Fallback to shared/landing path if brand-specific icon missing
                    e.currentTarget.src = '/images/landing/icons/verified.svg'
                  }}
                  alt=""
                  className="size-5 shrink-0 object-contain"
                  aria-hidden="true"
                />
                <span className="mt-0.5">{bullet}</span>
              </li>
            ))}
          </ul>

          {/* Action Trigger Button */}
          <Button variant="secondary" className="cursor-pointer">
            {section.cta}
          </Button>
        </div>

        {/* Right Column: Media Canvas Container */}
        <div className="rounded-[40px] bg-[var(--color-accent-soft)]/40 w-full aspect-[4/3] relative overflow-hidden flex items-center justify-center lg:min-h-[600px]">
          <img
            src={`/images/${brand}/weightloss/weightlosshero.png`}
            alt={section.title.accent || 'Hero'}
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </section>
  )
}
