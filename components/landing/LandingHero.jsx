import {Button} from '@/components/ui/button'
import {TreatmentCard} from '@/components/landing/TreatmentCard'
import {localizedPath} from '@/lib/i18n/routing'

function ItemIcon({icon}) {
  if (!icon) return null
  return <img src={icon} alt="tickicon" className="size-5 shrink-0" aria-hidden="true" />
}

function HeadlineLine({parts}) {
  return (
    <>
      {parts.map((part, index) => (
        <span
          className={
            part.accent
              ? 'font-display font-medium text-[var(--color-hero-accent-text)]'
              : undefined
          }
          key={`${part.text}-${index}`}
        >
          {part.text}
          {index < parts.length - 1 ? ' ' : ''}
        </span>
      ))}
    </>
  )
}

function HeroHeadline({headline}) {
  return (
    <h1 className="text-balance max-w-4xl text-5xl font-small leading-[0.98] tracking-normal text-white sm:text-6xl lg:text-5xl xl:text-7xl">
      <HeadlineLine parts={headline.line1} />
      <br />
      <HeadlineLine parts={headline.line2} />
    </h1>
  )
}

function HeroBenefits({bullets}) {
  return (
    <ul className="grid gap-4 text-base font-medium text-white/92">
      {bullets.map(item => (
        <li className="flex items-center gap-3" key={item.text}>
          <ItemIcon icon={item.icon} />
          <span>{item.text}</span>
        </li>
      ))}
    </ul>
  )
}

function AssuranceStrip({actions, assurance, locale, brand}) {
  return (
    <section className="container-page relative z-10 mt-20 rounded-[32px] border border-black/10 bg-white p-6 sm:mt-28 sm:p-8">
      <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-col items-center gap-6 text-center md:flex-row md:text-left md:items-center">
          <div className="relative w-[110px] h-[90px] shrink-0 flex items-center justify-center select-none pointer-events-none">
            <div className="absolute left-10 top-3 h-[72px] w-[60px] rounded-[12px] overflow-hidden rotate-[15deg]">
              <img
                src={`/images/${brand}/landing/assurance2.png`}
                alt="Application dashboard UI preview"
                className="w-full h-full object-cover object-center scale-110"
              />
            </div>

            <div className="absolute left-0 top-2 h-[72px] w-[65px] rounded-[18px] overflow-hidden -rotate-[6deg] shadow-md z-10">
              <img
                src={`/images/${brand}/landing/assurance1.png`}
                alt="Licensed specialist portrait preview"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>

          <p className="text-xl tracking-tight text-slate-900 sm:text-[22px] font-medium">
            {assurance.title}
          </p>
        </div>

        <Button
          href={localizedPath('/treatments', locale)}
          variant="secondary"
          className="w-full md:w-auto px-6 py-3 rounded-full bg-black text-white font-semibold text-sm hover:opacity-90 transition"
        >
          {actions.exploreTreatments}
        </Button>
      </div>

      <div className="mt-6 w-full h-px bg-black/10" />

      <div className="mt-6 grid grid-cols-1 gap-y-5 gap-x-4 sm:grid-cols-3 lg:grid-cols-5">
        {assurance.items.map(item => (
          <div className="flex items-center gap-3 text-sm font-bold text-slate-800" key={item.text}>
            <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl p-2">
              <img
                src={item.icon}
                alt={`${item.text} icon`}
                className="w-full h-full object-contain"
                aria-hidden="true"
              />
            </span>
            <span className="text-balance leading-snug">{item.text}</span>
          </div>
        ))}
      </div>
    </section>
  )
}

export function LandingHero({common, landing, locale, brand}) {
  return (
    <section className="hero-noise relative overflow-hidden pb-20 pt-36 sm:pb-28 sm:pt-44">
      <div className="container-page relative z-10">
        <div className="grid gap-10 lg:grid-cols-[1fr_310px] lg:items-center">
          <div>
            <HeroHeadline headline={landing.hero.headline} />
          </div>
          <div className="lg:justify-self-end">
            <HeroBenefits bullets={landing.hero.bullets} />
          </div>
        </div>

        <div className="mt-12 grid gap-4 lg:mt-16 lg:grid-cols-[1.4fr_1fr_1fr] lg:gap-5">
          {landing.treatments.slice(0, 2).map((treatment, index) => (
            <TreatmentCard
              className={`lg:col-start-1 ${index === 0 ? 'lg:row-start-1' : 'lg:row-start-2'}`}
              key={treatment.href}
              locale={locale}
              treatment={treatment}
              brand={brand}
            />
          ))}

          <div className="grid grid-cols-2 gap-4 lg:contents lg:gap-5">
            {landing.treatments.slice(2).map((treatment, index) => (
              <TreatmentCard
                className={
                  index === 0
                    ? 'lg:col-start-2 lg:row-start-1'
                    : index === 1
                      ? 'lg:col-start-3 lg:row-start-1'
                      : index === 2
                        ? 'lg:col-start-2 lg:row-start-2'
                        : 'lg:col-start-3 lg:row-start-2'
                }
                key={treatment.href}
                locale={locale}
                treatment={treatment}
                brand={brand}
              />
            ))}
          </div>
        </div>

        <div className="mt-8 flex sm:hidden">
          <Button
            className="w-full"
            href={localizedPath('/assessment', locale)}
            size="lg"
            variant="secondary"
          >
            {common.actions.beginAssessment}
          </Button>
        </div>
        <div className="mt-10 hidden sm:flex">
          <Button href={localizedPath('/assessment', locale)} variant="primary">
            {common.actions.beginAssessment}
          </Button>
        </div>
      </div>
      <AssuranceStrip
        actions={common.actions}
        assurance={landing.assurance}
        locale={locale}
        brand={brand}
      />
    </section>
  )
}
