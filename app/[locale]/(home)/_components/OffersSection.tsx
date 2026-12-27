import { SectionHeading } from "@/components/sections/SectionHeading";
import { site, type Localized } from "@/components/site";
import { homeCopy } from "./content";
import { ProductRail } from "@/components/sections/ProductRail";
import home from "@/components/sections/blocks.module.css";

export function OffersSection({ locale }: Localized) {
  const { href } = site(locale);
  const copy = homeCopy(locale).offers;
  return (
    <section className={`${home.section} ${home.roomy} ${home.products} ${home.offers}`} aria-labelledby="offers-title">
      <div className={home.inner}>
        <SectionHeading id="offers-title" lead={copy.lead} rest={copy.rest}
          line={1} sticker={copy.by}
          action={{ href: href("offers"), label: copy.action }} />
      </div>
      <ProductRail locale={locale} label={copy.rest} />
    </section>
  );
}
