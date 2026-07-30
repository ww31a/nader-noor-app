import {Button} from '@/components/ui/button'
import {localizedPath} from '@/lib/i18n/routing'

export function AssuranceStrip({actions, assurance, locale, brand}) {
  return (
    <section className="container-page relative z-10 mt-20 rounded-[32px] border border-black/10 bg-white p-6 sm:mt-28 sm:p-8">
      <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-col items-center gap-6 text-center md:flex-row md:text-left md:items-center">
          <div className="relative w-[110px] h-[90px] shrink-0 flex items-center justify-center select-none pointer-events-none">
            <div className="absolute left-10 top-3 h-[63px] w-[60px] rounded-[12px] overflow-hidden animate-settle-right">
              <img
                src={`/images/${brand}/landing/assurance2.png`}
                alt="Application dashboard UI preview"
                className="w-full h-full object-cover object-center scale-110"
              />
            </div>

            <div className="absolute left-0 top-2 h-[72px] w-[65px] rounded-[18px] overflow-hidden shadow-md z-10 animate-settle-left">
              <img
                src={`/images/${brand}/landing/assurance1.png`}
                alt="Licensed specialist portrait preview"
                className="w-full h-full object-cover object-top"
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
