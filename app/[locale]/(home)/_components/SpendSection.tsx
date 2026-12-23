import { site, type Localized } from "@/components/site";
import { StickerWord } from "@/components/sections/SectionHeading";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Reveal } from "@/components/ui/Reveal";
import { homeCopy } from "./content";
import home from "@/components/sections/blocks.module.css";
import styles from "./SpendSection.module.css";

export function SpendSection({ locale }: Localized) {
  const { href } = site(locale);
  const copy = homeCopy(locale).spend;
  return (
    <section className={home.section} aria-labelledby="spend-title">
      <Reveal className={`${home.inner} ${styles.panel}`}>
        <div className={styles.art}>
          {[["set", 500], ["tube", 300], ["lotion", 800]].map(([kind, amount]) => (
            <div key={kind} className={styles.gift} data-gift={kind}>
              <div className={styles.hang} />
              <p>{copy.order}<strong>{amount} SAR</strong></p>
            </div>
          ))}
        </div>
        <div className={styles.copy}>
          <h2 id="spend-title"><strong>{copy.lead} <StickerWord>{copy.more}</StickerWord></strong><span>{copy.rest}</span></h2>
          <ButtonLink tone="compact" href={href("shop")}>{copy.action}</ButtonLink>
        </div>
      </Reveal>
    </section>
  );
}
