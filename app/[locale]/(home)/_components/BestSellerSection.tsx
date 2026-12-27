import Image from "next/image";
import beach from "@/public/home/best-beach.png";
import car from "@/public/home/best-car.png";
import pool from "@/public/home/best-pool.png";
import vanity from "@/public/home/best-vanity.png";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { site, type Localized } from "@/components/site";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { LoopVideo } from "@/components/ui/LoopVideo";
import { Rail } from "@/components/ui/Rail";
import { homeCopy } from "./content";
import home from "@/components/sections/blocks.module.css";
import styles from "./BestSellerSection.module.css";

const clips = [[pool, "pool"], [vanity, "vanity"], [car, "car"], [beach, "shore"]] as const;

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
      <Rail className={`${home.rail} ${styles.rail}`} aria-label={label("best-seller")}>
        {clips.map(([still, video]) => (
          <li key={video} className={styles.card}>
            <Image src={still} alt="" fill quality={90} sizes="(max-width: 767px) 260px, 380px" />
            <LoopVideo src={`/videos/${video}.mp4`} />
            <h3>{copy.product}</h3>
            <ButtonLink tone="dark" href={`/${locale}/products/body-lotion`}>{copy.cta}</ButtonLink>
          </li>
        ))}
      </Rail>
    </section>
  );
}
