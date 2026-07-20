import { headers } from "next/headers";
import { getI18n } from "@/lib/i18n/server";
import { getBrandFromHost } from "@/lib/brand";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";

export default async function MarketingLayout({ children, params }) {
  const { locale } = await params;
  const headersList = await headers();
  const brand = getBrandFromHost(headersList.get("host"));

  const { resources } = await getI18n(locale, brand, ["common", "landing", "footer"]);
  const common = resources[locale].common;
  const landing = resources[locale].landing;
  const footer = resources[locale].footer;

  return (
    <>
      <SiteHeader
        actions={common.actions}
        brandName={common.brand?.name || brand}
        locale={locale}
        nav={common.nav}
        menu={common.menu}
        trustItems={landing.trustItems}
      />
      {children}
      <SiteFooter brandName={common.brand?.name || brand} footer={footer} locale={locale} />
    </>
  );
}