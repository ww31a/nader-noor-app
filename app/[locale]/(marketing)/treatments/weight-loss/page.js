import React from 'react'
import {Button} from '@/components/ui/button'
import {HowItWorks} from '@/components/common/HowItWorks'
import {FAQSection} from '@/components/common/FaqSection'
import {LeadMagnetSection} from '@/components/landing/LeadMagnet'
import {getI18n} from '@/lib/i18n/server'
import {getBrand} from '@/lib/brand'
import {localizedPath} from '@/lib/i18n/routing'
import {WeightLossHero} from '@/components/treatments/weightloss/WeightLossHero'
import {TrustTrustpilotBanner} from '@/components/treatments/common/TrustBar.jsx'
import {PartnersStrip} from '@/components/common/PartnersStrip'
import {WeightLossTreatmentsSection} from '@/components/treatments/weightloss/weightLossSection'
import {TreatmentOptions} from '@/components/treatments/common/TreatmentOptions'
import {AllInOneSection} from '@/components/treatments/weightloss/AllInOneSection'
import {MeetDoctors} from '@/components/common/MeetDoctors'
import {PrivacySection} from '@/components/treatments/weightloss/PrivacySection'
import {WeightLossTestimonials} from '@/components/treatments/weightloss/WeightLossTestimonials'
import {TransparentPricing} from '@/components/treatments/common/TransparentPricing'
import {LeadMagnetCTA} from '@/components/treatments/weightloss/LeadMagnetCTA'

function StatCard({title, text}) {
  return (
    <div className="rounded-3xl border border-black/10 bg-white p-7 shadow-[0_10px_40px_rgba(0,0,0,0.04)]">
      <h3 className="text-xl font-bold">{title}</h3>
      <p className="mt-3 text-base leading-7 text-muted">{text}</p>
    </div>
  )
}

export async function generateMetadata({params}) {
  const {locale} = await params
  const brand = await getBrand()
  const {resources} = await getI18n(locale, brand, ['weightloss'])
  const meta = resources[locale]['weightloss'].meta

  return {
    title: meta.title,
    description: meta.description,
  }
}

export default async function WeightLossPage({params}) {
  const {locale} = await params
  const brand = await getBrand()

  const {resources} = await getI18n(locale, brand, ['common', 'landing', 'footer', 'weightloss'])

  const common = resources[locale].common
  const landing = resources[locale].landing
  const weightlossData = resources[locale]['weightloss']

  // Icon path helper for brand-specific or fallback landing icons
  const stepIcon = landing?.steps?.icon || `/images/${brand}/icons/step-blue.svg`

  return (
    <main className="min-h-screen text-black bg-white pt-20 lg:pt-25 overflow-x-hidden">
      <WeightLossHero section={weightlossData.weightLossHero} brand={brand} />
      <TrustTrustpilotBanner section={common.trustBanner} locale={locale} brand={brand} />
      <PartnersStrip partners={common.partners} locale={locale} />

      <WeightLossTreatmentsSection
        section={weightlossData.WeightLossTreatments}
        locale={locale}
        brand={brand}
        imagePaths={{
          card1: {
            mobile:
              locale === 'ar'
                ? `/images/${brand}/weightloss/treatment-hero-pill-mobile_ar.png`
                : `/images/${brand}/weightloss/treatment-hero-pill-mobile.png`,
            desktop:
              locale === 'ar'
                ? `/images/${brand}/weightloss/treatment-hero-pill_ar.png`
                : `/images/${brand}/weightloss/treatment-hero-pill.png`,
          },
          card2: `/images/${brand}/weightloss/break-cycle-bg.png`,
          card3: `/images/${brand}/weightloss/clinical-treatment-bg.png`,
        }}
      />

      <HowItWorks
        locale={locale}
        brand={brand}
        steps={weightlossData.steps}
        cta={common.actions.beginAssessment}
        themeColor="var(--color-accent)"
        customIcon={<img src={stepIcon} alt="" className="size-5" />}
      />

      <TreatmentOptions
        section={weightlossData.treatmentOptions}
        brand={brand}
        themeColor="var(--color-accent)"
        colorStops="rgba(255,64,0,1) 0%, rgba(255,223,208,0.4) 35%, rgba(255,255,255,0) 70%"
        cardVariant="default"
        imageConfig={[
          {
            src: `/images/${brand}/weightloss/treatmentstep1.png`,
            variant: 'fullbleed',
          },
          {
            src: `/images/${brand}/weightloss/treatmentstep2.png`,
            variant: 'fullbleed',
          },
          {
            src: `/images/${brand}/weightloss/treatmentstep3.png`,
            variant: 'fullbleed',
          },
        ]}
      />

      <AllInOneSection
        section={weightlossData.allInOne}
        brand={brand}
        renderMedia={
          <div className="w-full h-full relative flex items-center justify-center">
            <img
              src={
                locale === 'ar'
                  ? `/images/${brand}/weightloss/simpletips_ar.png`
                  : `/images/${brand}/weightloss/simpletips.png`
              }
              alt={`${brand} treatment tracking`}
              className="w-full h-full object-cover"
            />
          </div>
        }
      />

      <MeetDoctors
        section={common.doctors}
        locale={locale}
        brand={brand}
        icon={<img src={common?.doctors?.icon || stepIcon} alt="" className="size-5" />}
      />

      <PrivacySection
        section={weightlossData.privacy}
        brand={brand}
        renderMedia={
          <div className="w-full h-full relative flex items-center justify-center">
            <img
              src={`/images/${brand}/weightloss/yourhealth.png`}
              alt="Secure discreet unbranded shipping"
              className="w-full h-full object-cover"
            />
          </div>
        }
      />

      <WeightLossTestimonials
        section={weightlossData.testimonials}
        brand={brand}
        renderSliderImages={[
          <React.Fragment key="slide-fatima">
            <div className="relative h-full w-full rounded-2xl overflow-hidden bg-slate-50">
              <img
                src={`/images/${brand}/testimonial.png`}
                alt="Before"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="relative h-full w-full rounded-2xl overflow-hidden bg-slate-50">
              <img
                src={`/images/${brand}/testimonial1.png`}
                alt="After"
                className="w-full h-full object-cover"
              />
            </div>
          </React.Fragment>,
          <React.Fragment key="slide-tariq">
            <div className="relative h-full w-full rounded-2xl overflow-hidden bg-slate-50">
              <img
                src={`/images/${brand}/testimonial.png`}
                alt="Before"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="relative h-full w-full rounded-2xl overflow-hidden bg-slate-50">
              <img
                src={`/images/${brand}/testimonial1.png`}
                alt="After"
                className="w-full h-full object-cover"
              />
            </div>
          </React.Fragment>,
          <React.Fragment key="slide-aisha">
            <div className="relative h-full w-full rounded-2xl overflow-hidden bg-slate-50">
              <img
                src={`/images/${brand}/testimonial.png`}
                alt="Before"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="relative h-full w-full rounded-2xl overflow-hidden bg-slate-50">
              <img
                src={`/images/${brand}/testimonial1.png`}
                alt="After"
                className="w-full h-full object-cover"
              />
            </div>
          </React.Fragment>,
        ]}
      />

      <TransparentPricing
        section={weightlossData.pricing}
        brand={brand}
        labelIcon={<img src={stepIcon} alt="" className="size-5" />}
        accentColorClass="text-[var(--color-accent)]"
        cardGradients={{
          cardOne:
            'linear-gradient(to bottom, rgba(255, 64, 0, 1) 0%, rgba(255, 255, 255, 0) 30%, rgba(255, 255, 255, 0) 40%)',
          cardTwo:
            'linear-gradient(to bottom, var(--color-accent) 0%, rgba(255, 255, 255, 0) 30%, rgba(255, 255, 255, 0) 40%)',
        }}
        checkoutBaseUrl="/checkout"
      />

      <FAQSection
        section={common.faqs}
        locale={locale}
        brand={brand}
        badgeIcon={common?.faqs?.icon || stepIcon}
      />

      <LeadMagnetCTA
        section={weightlossData.leadMagnet}
        locale={locale}
        brand={brand}
        labelIcon={<img src={stepIcon} alt="" className="size-5" />}
        accentColorClass="text-[var(--color-accent)]"
        renderImage={
          <img
            src={`/images/${brand}/weightloss/lastCTA.png`}
            alt="Weight loss success story"
            className="w-full h-full object-cover object-center"
          />
        }
      />
    </main>
  )
}
