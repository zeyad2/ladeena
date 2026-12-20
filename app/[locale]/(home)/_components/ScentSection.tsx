import { SectionHeading } from "@/components/sections/SectionHeading";
import { site, type Localized } from "@/components/site";
import { homeCopy, stickers } from "./content";
import { ScentPanels } from "./ScentPanels";
import home from "./home.module.css";

export function ScentSection({ locale }: Localized) {
  const { href } = site(locale);
  const copy = homeCopy(locale).scent;
  return (
    <section className={home.section} aria-labelledby="scent-title">
      <div className={home.inner}>
        <SectionHeading id="scent-title" lead={copy.lead} rest={copy.rest}
          sticker={{ word: copy.way, color: stickers.sky, line: 2 }}
          action={{ href: href("scents"), label: copy.action }} />
      </div>
      <ScentPanels locale={locale} />
    </section>
  );
}
