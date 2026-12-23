import Image from "next/image";
import beach from "@/public/home/best-beach.png";
import car from "@/public/home/best-car.png";
import pool from "@/public/home/best-pool.png";
import vanity from "@/public/home/best-vanity.png";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { site, type Localized } from "@/components/site";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { homeCopy } from "./content";
import home from "@/components/sections/blocks.module.css";
import styles from "./BestSellerSection.module.css";

export function BestSellerSection({ locale }: Localized) {
  const { href, label } = site(locale);
  const copy = homeCopy(locale).best;
  return (
    <section className={home.section} aria-labelledby="best-title">
      <div className={home.inner}>
        <SectionHeading id="best-title" lead={copy.lead} rest={copy.rest}
          line={1} sticker={copy.by}
          action={{ href: href("best-seller"), label: label("shop") }} />
      </div>
      <ul className={`${home.rail} ${styles.rail}`} tabIndex={0} aria-label={label("best-seller")}>
        {[pool, vanity, car, beach].map((image, i) => (
          <li key={i} className={styles.card}>
            <Image src={image} alt="" fill sizes="(max-width: 767px) 260px, 380px" />
            <h3>{copy.product}</h3>
            <ButtonLink tone="dark" href={href("best-seller")}>{copy.cta}</ButtonLink>
          </li>
        ))}
      </ul>
    </section>
  );
}
