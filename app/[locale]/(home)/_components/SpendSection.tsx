import { site, type Localized } from "@/components/site";
import { StickerWord } from "@/components/sections/SectionHeading";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { homeCopy, stickers } from "./content";
import { GiftDrop } from "./GiftDrop";
import home from "./home.module.css";
import styles from "./SpendSection.module.css";

export function SpendSection({ locale }: Localized) {
  const { href } = site(locale);
  const copy = homeCopy(locale).spend;
  return (
    <section className={home.section} aria-labelledby="spend-title">
      <GiftDrop className={`${home.inner} ${styles.panel}`}>
        <div className={styles.art}>
          {[["set", 500], ["tube", 300], ["lotion", 800]].map(([kind, amount]) => (
            <div key={kind} className={styles.gift} data-gift={kind}>
              <div className={styles.hang} />
              <p>{copy.order}<strong>{amount} SAR</strong></p>
            </div>
          ))}
        </div>
        <div className={styles.copy}>
          <h2 id="spend-title"><strong>{copy.lead} <StickerWord word={copy.more} color={stickers.sky} /></strong><span>{copy.rest}</span></h2>
          <ButtonLink tone="dark" href={href("shop")}>{copy.action}</ButtonLink>
        </div>
      </GiftDrop>
    </section>
  );
}
