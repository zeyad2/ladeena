import Image from "next/image";
import type { ReactNode } from "react";
import hero from "@/public/hero.png";
import { Navbar } from "@/components/navigation/Navbar";
import type { Localized } from "@/components/site";
import styles from "./Hero.module.css";

type Props = Localized & {
  id: string;
  title: readonly [string, string];
  text: string;
  tone?: "even" | "heavy";
  children?: ReactNode;
};

export function Hero({ locale, id, title, text, tone = "even", children }: Props) {
  return (
    <section className={styles.hero} aria-labelledby={id}>
      <div className={styles.photo}>
        <Image src={hero} alt="" preload quality={90} sizes="(max-width: 767px) and (orientation: portrait) 310svh, 180vw" />
      </div>
      <Navbar locale={locale} overlay />
      <div className={styles.copy} data-tone={tone}>
        <h1 id={id}><strong>{title[0]}</strong><br />{title[1]}</h1>
        <p>{text}</p>
        {children && <div className={styles.actions}>{children}</div>}
      </div>
    </section>
  );
}
