import { Navbar } from "@/components/navigation/Navbar";
import { CatalogHead } from "@/components/sections/CatalogHead";
import { Features } from "@/components/sections/enquiry/Features";
import { Intro } from "@/components/sections/enquiry/Intro";
import { Moments } from "@/components/sections/enquiry/Moments";
import page from "@/components/sections/enquiry/page.module.css";
import { shopCopy } from "@/components/sections/shopContent";
import { menus, type Localized } from "@/components/site";
import { corporateCopy } from "./content";
import { Enquiry } from "./Enquiry";

export function CorporatePage({ locale, partnership }: Localized & { partnership?: boolean }) {
  return (
    <main className={page.page}>
      <div className={page.hero}>
        <Navbar locale={locale} />
        <CatalogHead locale={locale} tabs={["gifts", ...menus.gifts]} allLabel={shopCopy(locale).all} active="corporate" />
        <Intro id="corporate-title" copy={corporateCopy(locale).intro} />
      </div>
      <Moments locale={locale} />
      <Features locale={locale} />
      <Enquiry locale={locale} partnership={partnership} />
    </main>
  );
}
