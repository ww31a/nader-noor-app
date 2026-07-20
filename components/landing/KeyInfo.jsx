import Link from 'next/link'
import {Button} from '@/components/ui/button'
import {localizedPath} from '@/lib/i18n/routing'
import {FiArrowUpRight} from 'react-icons/fi'
import Image from 'next/image'

export function ArticleCard({article, index = 0, locale, brand}) {
  // Brand-aware illustration image assets matrix paths
  const images = [
    `/images/${brand}/landing/keyinfo1.png`,
    `/images/${brand}/landing/keyinfo2.jpg`,
    `/images/${brand}/landing/keyinfo3.jpg`,
  ]

  const imageSrc = images[index % images.length]
  const imagePlaceholderBg = brand === 'noor' ? 'bg-[#F9E2E8]' : 'bg-[#E3F2FF]'

  return (
    <div className="rounded-[20px] bg-white p-5 flex flex-col justify-between gap-4 border border-[#DFDFDF] h-full">
      <div className="space-y-4">
        <div
          className={`rounded-[14px] ${imagePlaceholderBg} h-50 w-full relative overflow-hidden select-none pointer-events-none`}
        >
          <Image
            src={imageSrc}
            alt={article.title || 'Key health information illustration asset'}
            fill
            priority={index === 0}
            className="object-cover object-[50%_20%]"
            sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
          />
        </div>

        <p className="text-base sm:text-lg leading-snug text-slate-900 tracking-tight min-h-[3.5rem] flex items-start">
          {article.title}
        </p>
      </div>

      <Button
        href={localizedPath('/assessment', locale)}
        variant="outlineblack"
        className="self-start rounded-full text-xs font-semibold"
      >
        {article.cta}
      </Button>
    </div>
  )
}

function TopicGrid({topics, allAreas, locale, brand}) {
  const mainTopics = topics.filter(t => !t.isMore)
  const moreTopic = topics.find(t => t.isMore) || {label: '& more', href: '/faqs'}

  const gridBorderColor = brand === 'noor' ? 'border-pink-300/30' : 'border-blue-400/30'
  const arrowColor = brand === 'noor' ? 'text-pink-600' : 'text-blue-500'

  return (
    <div className={`border-t ${gridBorderColor} mt-6 select-none`}>
      <div className={`grid grid-cols-2 md:grid-cols-3 border-l ${gridBorderColor}`}>
        {mainTopics.map((topic, index) => (
          <Link
            key={topic.label || index}
            href={localizedPath(topic.href, locale)}
            className={`group relative flex flex-col justify-between p-5 pr-10 border-b border-r ${gridBorderColor} hover:bg-white/40 transition-all duration-200 min-h-[96px] sm:min-h-[110px]`}
          >
            <span className="text-sm sm:text-base text-slate-900 tracking-tight leading-tight max-w-[85%]">
              {topic.label}
            </span>
            <FiArrowUpRight
              className={`absolute right-4 bottom-4 ${arrowColor} text-lg sm:text-xl transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 pointer-events-none`}
            />
          </Link>
        ))}

        <div
          className={`col-span-2 md:col-span-1 grid grid-cols-2 md:flex md:items-center md:justify-between p-5 border-b border-r ${gridBorderColor} min-h-[72px] sm:min-h-[110px]`}
        >
          <Link
            href={localizedPath(moreTopic.href, locale)}
            className="flex items-center hover:opacity-80 transition-opacity"
          >
            <span className="text-sm sm:text-base text-slate-900 tracking-tight">
              {moreTopic.label}
            </span>
          </Link>

          <div className="flex items-center justify-end md:justify-start">
            <Link href={localizedPath(moreTopic.href, locale)}>
              <span className="inline-flex items-center justify-center rounded-full bg-black text-white text-xs sm:text-sm font-semibold px-6 py-2.5 shadow-sm transition-transform active:scale-[0.96] cursor-pointer hover:bg-[var(--color-accent)]">
                {allAreas}
              </span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export function KeyInfo({section, locale, brand}) {
  const config = {
    noor: {
      background: 'linear-gradient(180deg, #F9E2E8 0%, #FAF9F1 100%)',
      accentTextColor: 'text-[#9A3B5A]',
      badgeIcon: `/images/icons/step-red.svg`,
      border: '5px solid #FAFAFA',
    },
    nader: {
      background: 'linear-gradient(180deg, #E3F2FF 0%, #FAF9F1 100%)',
      accentTextColor: 'text-[#56A2CD]',
      badgeIcon: `/images/icons/steps.svg`,
    },
  }

  const currentBrand = config[brand] || config.nader

  return (
    <section className="px-4 sm:px-6 py-6">
      <div
        className="rounded-[32px] overflow-hidden py-16 px-4 sm:px-8 shadow-sm border border-blue-100/20"
        style={{background: currentBrand.background}}
      >
        <div className="max-w-5xl mx-auto w-full">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 mb-4">
              <img src={currentBrand.badgeIcon} alt="" className="size-5 shrink-0" />
              <span className="text-xs sm:text-sm text-slate-500 tracking-wide uppercase">
                {section.label}
              </span>
            </div>
            <h2 className="text-4xl sm:text-5xl lg:text-5xl text-slate-900 tracking-tight leading-[1.1]">
              <span className={` font-display ${currentBrand.accentTextColor}`}>
                {section.title.accent}
              </span>{' '}
              {section.title.after}
            </h2>
          </div>

          <div className="flex overflow-x-auto gap-4 snap-x snap-mandatory scrollbar-none pb-6 -mx-4 px-4 sm:mx-0 sm:px-0 sm:grid sm:grid-cols-2 lg:grid-cols-3 sm:pb-0 mb-12">
            {section.articles?.map((article, idx) => (
              <div key={article.title} className="w-[70vw] sm:w-auto shrink-0 snap-center">
                <ArticleCard index={idx} article={article} locale={locale} brand={brand} />
              </div>
            ))}
          </div>

          <TopicGrid
            topics={section.topics}
            allAreas={section.allAreas}
            locale={locale}
            brand={brand}
          />
        </div>
      </div>
    </section>
  )
}
