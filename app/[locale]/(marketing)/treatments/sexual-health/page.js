import React from 'react'
import {getI18n} from '@/lib/i18n/server'
import {getBrand} from '@/lib/brand'
import {SexualHealthHero} from '@/components/treatments/sexual-health/SexualHealthHero'
import {TrustTrustpilotBanner} from '@/components/treatments/common/TrustBar'
import {PartnersStrip} from '@/components/common/PartnersStrip'
import {SexualHealthOptions} from '@/components/treatments/sexual-health/SexualHealthOptions'
import {HowItWorks} from '@/components/common/HowItWorks'
import {TreatmentOptions} from '@/components/treatments/common/TreatmentOptions'
import {PrivacyDiscretionBlock} from '@/components/treatments/sexual-health/PrivacyDiscretionBlock'
import {ExpertGuidance} from '@/components/treatments/sexual-health/ExpertGuidance'
import {MeetDoctors} from '@/components/common/MeetDoctors'
import {TransparentPricing} from '@/components/treatments/common/TransparentPricing'
import {FAQSection} from '@/components/common/FaqSection'
import {CTASection} from '@/components/treatments/sexual-health/CTASection'

export async function generateMetadata({params}) {
  const resolvedParams = await params
  const locale = resolvedParams.locale
  // Priority: 1. Route params, 2. Brand resolution helper
  const brand = resolvedParams.brand || (await getBrand())

  const {resources} = await getI18n(locale, brand, ['sexualhealth'])
  const meta = resources[locale]?.sexualhealth?.meta || {}

  return {
    title: meta?.title,
    description: meta?.description,
  }
}

export default async function SexualHealthPage({params}) {
  const resolvedParams = await params
  const locale = resolvedParams.locale
  // Priority: 1. Route params, 2. Brand resolution helper
  const brand = resolvedParams.brand || (await getBrand())

  const {resources} = await getI18n(locale, brand, ['common', 'sexualhealth'])

  const common = resources[locale]?.common || {}
  const sexualHealthData = resources[locale]?.sexualhealth || {}

  return (
    <main className="min-h-screen text-black bg-white pt-20 lg:pt-10 overflow-x-hidden">
      <SexualHealthHero
        section={sexualHealthData?.hero}
        ctaLabel={common?.actions?.beginAssessment}
        locale={locale}
        brand={brand}
      />
      <TrustTrustpilotBanner section={common.trustBanner} locale={locale} brand={brand} />
      <PartnersStrip partners={common.partners} locale={locale} />
      <SexualHealthOptions
        section={sexualHealthData?.treatmentsSection}
        locale={locale}
        brand={brand}
      />

      <HowItWorks
        locale={locale}
        brand={brand}
        steps={sexualHealthData?.steps}
        cta={common?.actions?.beginAssessment}
        themeColor="#FF4000"
        customIcon={<img src={sexualHealthData?.steps?.icon} alt="" className="size-5" />}
      />
      <TreatmentOptions
        section={sexualHealthData?.treatmentOptions}
        brand={brand}
        themeColor="#FF6B35"
        colorStops="rgba(255,107,53,0.9) 0%, rgba(255,200,180,0.3) 40%, rgba(255,255,255,0) 70%"
        cardVariant="default"
        showBar={false}
        imageConfig={[
          {
            src:
              locale === 'ar'
                ? `/images/nader/sexualhealth/treatmentstep1_ar.png`
                : `/images/nader/sexualhealth/treatmentstep1.png`,
            variant: 'fullbleed',
          },
          {
            src:
              locale === 'ar'
                ? `/images/nader/sexualhealth/treatmentstep2_ar.png`
                : `/images/nader/sexualhealth/treatmentstep2.png`,
            variant: 'fullbleed',
          },
          {
            src: `/images/${brand}/sexualhealth/treatmentstep3.png`,
            variant: 'fullbleed',
          },
        ]}
      />
      <ExpertGuidance
        section={sexualHealthData?.expertGuidanceBlock}
        brand={brand}
        themeColor="#FF4000"
        leftSideImage={
          <img
            src={
              locale === 'ar'
                ? `/images/${brand}/sexualhealth/expertguidance_ar.png`
                : `/images/${brand}/sexualhealth/expertguidance.png`
            }
            alt="Wellness Chart Support"
            className="w-full h-full object-cover"
          />
        }
      />
      <MeetDoctors
        section={common.doctors}
        locale={locale}
        brand={brand}
        themeColor="#FF4000"
        icon={<img src="/images/icons/step-orange.svg" alt="" className="size-5" />}
      />
      <PrivacyDiscretionBlock
        section={sexualHealthData?.privacyBlock}
        locale={locale}
        brand={brand}
        themeColor="#FF4000"
        rightSideImage={
          <img
            src={`/images/${brand}/sexualhealth/feelbetter.png`}
            alt="Feel Better"
            className="w-full h-full object-cover object-top"
          />
        }
      />
      <TransparentPricing
        section={sexualHealthData.pricing}
        brand={brand}
        accentColorClass="text-[#FF4000]"
        cardGradients={{
          cardOne:
            'linear-gradient(to bottom, rgba(255, 64, 0, 1) 0%, rgba(255, 255, 255, 0) 30%, rgba(255, 255, 255, 0) 40%)',
          cardTwo:
            'linear-gradient(to bottom, var(--color-accent) 0%, rgba(255, 255, 255, 0) 30%, rgba(255, 255, 255, 0) 40%)',
        }}
        checkoutBaseUrl="/checkout"
      />
      <FAQSection
        section={common?.faqs || sexualHealthData?.faqSection}
        badgeIcon={common?.faqs?.icon}
        locale={locale}
        brand={brand}
        accentColor="text-[#FF4000]"
      />
      <CTASection data={sexualHealthData?.ctaSection} locale={locale} brand={brand} />
    </main>
  )
}
