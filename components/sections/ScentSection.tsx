import { site, type Localized } from "@/components/site";
import blocks from "./blocks.module.css";
import { ScentPanels } from "./ScentPanels";
import { SectionHeading } from "./SectionHeading";

export function ScentSection({ locale }: Localized) {
  const { ar, href } = site(locale);
  return (
    <section className={`${blocks.section} ${blocks.roomy}`} aria-labelledby="scent-title">
      <div className={blocks.inner}>
        <SectionHeading id="scent-title" lead={ar ? "عطرك" : "Your Scent"} rest={ar ? "على" : "Your"}
          sticker={ar ? "طريقتك" : "Way"}
          action={{ href: href("scents"), label: ar ? "اكتشف المزيد" : "Explore More" }} />
      </div>
      <ScentPanels locale={locale} />
    </section>
  );
}
