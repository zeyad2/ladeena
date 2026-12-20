import { SectionHeading } from "@/components/sections/SectionHeading";
import { site, type Localized } from "@/components/site";
import { homeCopy, stickers } from "./content";
import { ProductRail } from "./ProductRail";
import home from "./home.module.css";

export function OffersSection({ locale }: Localized) {
  const { href } = site(locale);
  const copy = homeCopy(locale).offers;
  return (
    <section className={home.section} aria-labelledby="offers-title">
      <div className={home.inner}>
        <SectionHeading id="offers-title" lead={copy.lead} rest={copy.rest}
          sticker={{ word: copy.by, color: stickers.pink, line: 1 }}
          action={{ href: href("offers"), label: copy.action }} />
      </div>
      <ProductRail locale={locale} />
    </section>
  );
}
