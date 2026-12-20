import Image from "next/image";
import about from "@/public/home/about.png";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { site, type Localized } from "@/components/site";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { homeCopy, stickers } from "./content";
import home from "./home.module.css";
import styles from "./AboutSection.module.css";

export function AboutSection({ locale }: Localized) {
  const { href } = site(locale);
  const copy = homeCopy(locale).about;
  return (
    <section className={home.section} aria-labelledby="about-title">
      <div className={`${home.inner} ${styles.about}`}>
        <div className={styles.copy}>
          <SectionHeading id="about-title" lead={copy.lead} text={copy.text}
            sticker={{ word: copy.us, color: stickers.sky, line: 1 }} />
          <ButtonLink tone="dark" href={href("story")}>{copy.action}</ButtonLink>
        </div>
        <div className={styles.photo}>
          <Image src={about} alt="" fill sizes="(max-width: 767px) 92vw, 45vw" />
        </div>
      </div>
    </section>
  );
}
