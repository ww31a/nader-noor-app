'use client'

import Image from 'next/image'
import Link from 'next/link'
import {cn} from '@/lib/utils'
import {localizedPath} from '@/lib/i18n/routing'
import {FaArrowRight} from 'react-icons/fa'

function SplitTitle({title}) {
  if (typeof title === 'string') {
    const [first, ...rest] = title.split(' ')
    return (
      <span className="font-body text-slate-900">
        <span className="font-display font-medium text-[var(--color-secondary)] mr-1 rtl:mr-0 rtl:ml-1">{first}</span>
        {rest.length ? <span>{rest.join(' ')}</span> : null}
      </span>
    )
  }
  return (
    <span className="font-body text-slate-900">
      {title.parts.map((part, i) => (
        <span
          key={i}
          className={part.accent ? 'font-display font-medium text-[var(--color-secondary)]' : undefined}
        >
          {part.text}{i < title.parts.length - 1 ? ' ' : ''}
        </span>
      ))}
    </span>
  )
}

function ProductImage({src, alt, media, brand}) {
  // Mobile-first approach: Base classes are for mobile, sm: classes are your original web positions
  const mediaStyles = {
    pen: 'scale-[0.9] translate-x-12 translate-y-0 object-center sm:scale-[1.1] sm:-translate-x-28 sm:translate-y-3 sm:object-right',
    dropper:
      brand === 'noor'
        ? 'scale-[1.2] translate-y-2 -translate-x-6 lg:scale-[1.1] md:-translate-y-0 md:translate-x-5'
        : 'scale-[0.65] translate-y-5 lg:scale-[0.85] md:-translate-y-0 md:translate-x-5',
    tablets:
      'scale-[0.9] translate-x-8 translate-y-8 object-center-bottom sm:scale-[1.0] sm:translate-y-1 sm:translate-x-10 sm:object-center',
    bottle:
      'scale-[1.0] translate-y-12 object-center-bottom sm:scale-[1.25] sm:translate-y-10 sm:translate-x-16',
    pump:
      brand === 'noor'
        ? 'scale-[0.8] translate-y-6 md:-translate-y-5 object-[20%_20%] sm:scale-[1] sm:translate-x-1 sm:translate-x-16 sm:-rotate-20'
        : 'scale-[1.0] object-center sm:scale-[1.15] sm:translate-x-1 sm:translate-x-16 sm:-rotate-20',
    kit:
      brand === 'noor'
        ? 'scale-[0.6] translate-y-4 object-center-bottom sm:scale-[1.2] sm:-translate-y-1'
        : 'scale-[0.9] translate-y-4 object-center-bottom sm:scale-[0.8] sm:translate-y-5',
  }

  const currentStyle = mediaStyles[media] || 'scale-100 object-right-bottom'

  return (
    <div className="absolute inset-0 z-0 select-none pointer-events-none" aria-hidden="true">
      <Image
        src={src}
        alt={alt}
        fill
        className={cn(
          'object-contain transition-transform duration-300 group-hover:scale-[0.9]',
          currentStyle
        )}
        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
        priority
      />
    </div>
  )
}

export function TreatmentCard({treatment, locale, className, brand = 'nader'}) {
  const titleText = typeof treatment.title === 'string' ? treatment.title : ''

  return (
    <Link
      className={cn(
        'group relative isolate h-[175px] sm:h-[195px] overflow-hidden rounded-[24px] bg-white p-5 text-black shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]',
        className
      )}
      href={localizedPath(treatment.href, locale)}
      aria-label={`${titleText} treatment`}
      role="link"
    >
      {/* Keeping text bound to the left side so it never collides with assets */}
      <h3 className="relative z-10 text-xl font-bold tracking-tight max-w-[65%] pr-4 rtl:pr-0 rtl:pl-4">
        <SplitTitle title={treatment.title} />
      </h3>

      {treatment.image ? (
        <ProductImage src={treatment.image} alt={titleText} media={treatment.media} brand={brand} />
      ) : (
        <ProductPlaceholder media={treatment.media} />
      )}

      {/* Forced layout position to lock arrow to bottom-right on mobile, top-right on desktop */}
      <span
        className="absolute bottom-4 right-4 sm:bottom-auto sm:top-5 rtl:right-auto rtl:left-4 z-10 inline-flex size-8 items-center justify-center rounded-full bg-black text-white transition duration-300 group-hover:bg-[var(--color-accent)]"
        aria-hidden="true"
      >
        <FaArrowRight className="rtl:rotate-180 text-[11px]" />
      </span>
    </Link>
  )
}
