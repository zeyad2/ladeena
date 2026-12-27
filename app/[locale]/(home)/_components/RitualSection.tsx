import Image from "next/image";
import ritual from "@/public/home/your-way-ritual.png";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { site, type Localized } from "@/components/site";
import { LoopVideo } from "@/components/ui/LoopVideo";
import { homeCopy } from "./content";
import home from "@/components/sections/blocks.module.css";
import styles from "./RitualSection.module.css";

export function RitualSection({ locale }: Localized) {
  const { href } = site(locale);
  const copy = homeCopy(locale).ritual;
  return (
    <section className={home.section} aria-labelledby="ritual-title">
      <div className={`${home.inner} ${styles.ritual}`}>
        <SectionHeading id="ritual-title" lead={copy.lead} rest={copy.rest} text={copy.text}
          sticker={copy.way}
          action={{ href: href("your-way"), label: copy.action }} />
        <ol className={styles.steps}>
          {copy.steps.map((step, i) => (
            <li key={step} data-step={i}>
              <span className={styles.art}>
                <Image src={ritual} alt={`${i + 1}. ${step}`} fill sizes="(max-width: 767px) 100vw, 50vw" />
              </span>
              <LoopVideo src="/videos/ritual.mp4" className={styles.art} />
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
