import Image from "next/image";
import { Fragment } from "react";

const PARTNERS = [
  // Only SFDA has an Arabic version (hasAr: true)
  { name: "Saudi Food and Drug Authority", src: "/images/partners/sfda", hasAr: true },
  { name: "tap", src: "/images/partners/tap", hasAr: false },
  { name: "Amazon Web Services", src: "/images/partners/aws", hasAr: false },
  { name: "SMSA Express", src: "/images/partners/smsa", hasAr: false },
];

function PartnerLogo({ name, src, hasAr, isAr }) {
  // Append _ar only if we are in Arabic mode AND the partner has an Arabic asset
  const logoSrc = (isAr && hasAr) ? `${src}_ar.svg` : `${src}.svg`;

  return (
    <div className="flex flex-1 items-center justify-center px-3 md:px-4 py-4">
      <Image
        src={logoSrc}
        alt={name}
        width={190}
        height={74}
        className="h-16 md:h-18 lg:h-20 w-auto object-contain grayscale opacity-70"
      />
    </div>
  );
}

export function PartnersStrip({ partners, locale = "en" }) {
  const isAr = locale === "ar";

  return (
    <section className="py-10" dir="ltr">
      <div className="container-page">
        <p className="text-center text-base text-black mb-10">
          {partners.title}
        </p>

        {/* Desktop - single row */}
        <div className="hidden sm:flex items-center w-full">
          {PARTNERS.map((partner, index) => (
            <Fragment key={partner.name}>
              <PartnerLogo {...partner} isAr={isAr} />
              {index < PARTNERS.length - 1 && (
                <div className="h-10 w-px bg-black/10 shrink-0" />
              )}
            </Fragment>
          ))}
        </div>

        {/* Mobile - 2x2 grid (Cleaned up: Removed bg-slate-50/50) */}
        <div className="grid grid-cols-2 gap-6 sm:hidden">
          {PARTNERS.map((partner) => {
            const mobileSrc = (isAr && partner.hasAr) ? `${partner.src}_ar.svg` : `${partner.src}.svg`;
            return (
              <div key={partner.name} className="flex items-center justify-center p-4 h-24">
                <Image
                  src={mobileSrc}
                  alt={partner.name}
                  width={150}
                  height={60}
                  className="h-14 w-auto object-contain grayscale opacity-75"
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}