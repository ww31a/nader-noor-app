'use client'

import {useState} from 'react'
import {Button} from '@/components/ui/button'
import {TextField} from '@/components/ui/text-field'

export function LeadMagnetSection({section, locale, brand}) {
  const [email, setEmail] = useState('')

  const handleSubmit = e => {
    e.preventDefault()
    console.log('Submitted email:', email)
  }

  // ─── BRAND CONFIG MATRIX ───
  const isNoor = brand === 'noor'

  const config = {
    textColor: isNoor ? 'text-[#9A3B5A]' : 'text-[#7ea3cc]',
    blobColor: isNoor ? '#FACAD9' : '#8EBEFF',
    // Fallback path definition logic handles missing parameters seamlessly
    imagePath: `/images/${brand}/landing/iphonecta.png`,
    sectionIcon: section.icon,
  }

  return (
    <section className="px-4 sm:px-6 py-12 w-full max-w-[1400px] mx-auto relative overflow-hidden">
      {/* ─── BACKGROUND GRADIENT BLOB ─── */}
      <div
        className="absolute left-1/2 bottom-[-100px] -translate-x-1/2 w-[500px] h-[300px] rounded-full blur-[80px] opacity-60 pointer-events-none mix-blend-multiply z-0"
        style={{
          background: `radial-gradient(circle, ${config.blobColor} 0%, rgba(255,255,255,0) 70%)`,
        }}
      />

      {/* ─── CARDS CONTAINER ─── */}
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
        {/* Left Side: Form Content Panel */}
        <div className="rounded-[32px] bg-white border border-black/[0.03] p-8 sm:p-12 lg:p-16 flex flex-col justify-between items-start min-h-[540px] shadow-[0_4px_30px_rgba(0,0,0,0.01)]">
          {/* Top Label & Headers */}
          <div className="w-full">
            <div className="inline-flex items-center gap-2 mb-6">
              <img src={config.sectionIcon} alt="" className="size-5 shrink-0" />{' '}
              <span className="text-sm text-black/50 tracking-tight">{section.label}</span>
            </div>

            <h2 className="text-4xl sm:text-5xl lg:text-[56px] leading-[1.1] tracking-tight text-[#111827] mb-6 max-w-[540px]">
              <span className={`font-display font-medium ${config.textColor}`}>
                {section.title.accent}
              </span>{' '}
              {section.title.after}
            </h2>

            <p className="text-base sm:text-lg text-black/50 font-normal max-w-[460px] leading-relaxed mb-10">
              {section.description}
            </p>
          </div>

          {/* Form Processing Box */}
          <form onSubmit={handleSubmit} className="w-full max-w-[480px] flex flex-col gap-3">
            <TextField
              type="email"
              name="email"
              placeholder={section.form.placeholder}
              value={email}
              onChange={e => setEmail(e.target?.value || '')}
              required
              className="[&>input]:border-black/10 [&>input]:text-black [&>input]:placeholder:text-black/30 [&>input]:min-h-[60px] [&>input]:px-6 [&>input]:text-base [&>input]:bg-gray-50/50 focus:[&>input]:border-black focus:[&>input]:bg-white"
            />

            <Button type="submit" variant="secondary" className="w-full min-h-[60px]">
              {section.form.submit}
            </Button>
          </form>
        </div>

        {/* Right Side: Media Asset Container */}
        <div className="rounded-[32px] bg-[#ebebeb] relative overflow-hidden min-h-[540px] lg:h-auto shadow-[0_4px_30px_rgba(0,0,0,0.01)]">
          <img
            src={config.imagePath}
            alt="iphone-cta"
            className="absolute inset-0 w-full h-full object-cover object-top z-0 select-none pointer-events-none"
          />

          {/* ─── 20% BLACK BLUR FLOATING CARD (Skills board) ─── */}
          <div
            className="absolute bottom-8 left-6 right-6 sm:left-8 sm:right-auto sm:w-[360px] rounded-[28px] border border-white/10 p-6 backdrop-blur-xl z-10 shadow-2xl select-none text-white"
            style={{backgroundColor: 'rgba(0, 0, 0, 0.20)'}}
          >
            <div className="flex items-start justify-between mb-1">
              <div>
                <h4 className="text-sm font-medium text-white/75 tracking-tight">
                  {section.skillsBoard?.title}{' '}
                  <span className="text-xs text-white/40 font-normal">
                    {section.skillsBoard?.titleSuffix}
                  </span>
                </h4>
                <p className="text-3xl font-bold tracking-tight mt-1">2.80%</p>
              </div>
              <span className="text-white/60 text-lg cursor-pointer hover:text-white">•••</span>
            </div>

            <div className="mt-8 space-y-4">
              <div>
                <div className="flex justify-between text-[11px] text-white/60 mb-1.5">
                  <span>{section.skillsBoard?.workout}</span>
                  <span className="font-semibold text-white/90">42%</span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
                  <div
                    className="h-full rounded-full"
                    style={{
                      background:
                        'linear-gradient(90deg, #1495FA 0%, #72DDF5 25%, #C0EDDC 50%, #F3BC74 75%, #FF4000 100%)',
                    }}
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-[11px] text-white/60 mb-1.5">
                  <span>{section.skillsBoard?.sleep}</span>
                  <span className="font-semibold text-white/90">36%</span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
                  <div className="h-full rounded-full" style={{background: '#FF4000'}} />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-[11px] text-white/60 mb-1.5">
                  <span>{section.skillsBoard?.diet}</span>
                  <span className="font-semibold text-white/90">20%</span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
                  <div
                    className="h-full rounded-full"
                    style={{background: isNoor ? '#9A3B5A' : '#56A2CD'}}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
