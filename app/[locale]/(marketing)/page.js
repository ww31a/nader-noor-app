import {headers} from 'next/headers'
import {LandingHero} from '@/components/landing/LandingHero'
import {HowItWorks} from '@/components/common/HowItWorks'
import {getI18n} from '@/lib/i18n/server'
import {getBrandFromHost} from '@/lib/brand'
import {TreatmentSpotlight} from '@/components/landing/TreatmentSpotlight'
import {PartnersStrip} from '@/components/common/PartnersStrip'
import {SexualHealthSpotlight} from '@/components/landing/SexualHealthSpotlight'
import {LiveLonger} from '@/components/landing/LiveLonger'
import {Testimonials} from '@/components/landing/Testimonials'
import {MeetDoctors} from '@/components/common/MeetDoctors'
import {KeyInfo} from '@/components/landing/KeyInfo'
import {FAQSection} from '@/components/common/FaqSection'
import {LeadMagnetSection} from '@/components/landing/LeadMagnet'

export async function generateMetadata({params}) {
  const {locale} = await params
  const headersList = await headers()
  const brand = getBrandFromHost(headersList.get('host'))
  const {resources} = await getI18n(locale, brand, ['landing'])
  const landing = resources[locale].landing

  return {
    title: landing.meta.title,
    description: landing.meta.description,
  }
}

export default async function Home({params}) {
  const {locale} = await params
  const headersList = await headers()
  const brand = getBrandFromHost(headersList.get('host'))

  const {resources} = await getI18n(locale, brand, ['common', 'landing', 'footer'])
  const common = resources[locale].common
  const landing = resources[locale].landing

  return (
    <main>
      <LandingHero common={common} landing={landing} locale={locale} brand={brand} />
      <HowItWorks
        locale={locale}
        steps={landing.steps}
        cta={common.actions.beginAssessment}
        themeColor="var(--color-accent)"
        customIcon={<img src={landing.steps.icon} alt="" className="size-5" />}
      />
      <TreatmentSpotlight spotlight={landing.spotlight} locale={locale} brand={brand} />
      <PartnersStrip partners={common.partners} />
      <SexualHealthSpotlight section={landing.sexualHealth} locale={locale} brand={brand} />
      <LiveLonger section={landing.liveLonger} locale={locale} brand={brand} />
      <Testimonials section={landing.testimonials} locale={locale} brand={brand} />
      <MeetDoctors
        section={common.doctors}
        locale={locale}
        icon={<img src={common.doctors.icon} alt="" className="size-5" />}
      />
      <KeyInfo section={landing.keyInfo} locale={locale} brand={brand} />
      <FAQSection section={common.faqs} locale={locale} badgeIcon={common.faqs.icon} />
      <LeadMagnetSection section={landing.leadMagnet} locale={locale} brand={brand} />
    </main>
  )
}
