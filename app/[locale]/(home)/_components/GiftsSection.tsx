import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import cards from "@/public/home/gift-cards.png";
import corporate from "@/public/home/gift-corporate.png";
import sets from "@/public/home/gift-sets.jpg";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { CenteredRail } from "@/components/ui/CenteredRail";
import { site, type Destination, type Localized } from "@/components/site";
import { homeCopy } from "./content";
import home from "@/components/sections/blocks.module.css";
import styles from "./GiftsSection.module.css";

const gifts: [Destination, StaticImageData][] = [["gift-sets", sets], ["gift-cards", cards], ["corporate", corporate]];

export function GiftsSection({ locale }: Localized) {
  const { href, label } = site(locale);
  const copy = homeCopy(locale).gifts;
  return (
    <section className={`${home.section} ${styles.section}`} aria-labelledby="gifts-title">
      <div className={home.inner}>
        <SectionHeading id="gifts-title" lead={copy.lead} rest={copy.rest} text={copy.text}
          sticker={copy.way}
          action={{ href: href("gifts"), label: copy.action }} />
      </div>
      <CenteredRail className={`${home.rail} ${styles.gifts}`} label={label("gifts")} start={locale === "en"}>
        {gifts.map(([id, image]) => (
          <li key={id}>
            <Link href={href(id)}>
              <Image src={image} alt="" fill sizes="(max-width: 767px) 343px, 30vw" />
              <span>{label(id)}</span>
              <Image className={styles.arrow} src="/home/arrow-up-white.svg" width={56} height={56} alt="" />
            </Link>
          </li>
        ))}
      </CenteredRail>
    </section>
  );
}
