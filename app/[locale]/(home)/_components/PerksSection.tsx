import Image from "next/image";
import type { Localized } from "@/components/site";
import { homeCopy } from "./content";
import home from "@/components/sections/blocks.module.css";
import styles from "./PerksSection.module.css";

const icons = ["shipping", "gift", "installments", "secure"];

export function PerksSection({ locale }: Localized) {
  const perks = homeCopy(locale).perks;
  return (
    <section className={home.section} aria-label={locale === "ar" ? "مزايا التسوق" : "Shopping benefits"}>
      <ul className={`${home.inner} ${styles.perks}`}>
        {perks.map(([title, text], i) => (
          <li key={title}>
            <Image src={`/home/perk-${icons[i]}.svg`} width={32} height={32} alt="" />
            <p><strong>{title}</strong>{text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
