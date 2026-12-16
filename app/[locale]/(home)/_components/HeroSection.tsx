import Image from "next/image";
import Link from "next/link";
import hero from "@/public/hero.png";
import { Navbar } from "@/components/navigation/Navbar";
import { site, type Localized } from "@/components/site";
import { ButtonLink } from "@/components/ui/ButtonLink";
import styles from "./HeroSection.module.css";

export function HeroSection({ locale }: Localized) {
  const { ar, href, label } = site(locale);
  return (
    <section className={styles.hero} aria-labelledby="welcome">
      <div className={styles.photo}>
        <Image src={hero} alt="" preload sizes="(max-width: 767px) 300svh, 180vw" />
      </div>
      <Navbar locale={locale} overlay />
      <div className={styles.copy}>
        <h1 id="welcome">
          <strong>{ar ? "يا هلا" : "Welcome to"}</strong><br />
          {ar ? "بأيام إشراقتك" : "Your Glow Era"}
        </h1>
        <p>{ar
          ? "تعرّفي على مفضّلاتك الجديدة للعناية بنفسك. عناية بالبشرة والجسم تحوّل روتينك اليومي للحظات ثقة ورفاهية تستاهلينها. شويّة وقت لك، وشويّة حب لبشرتك."
          : "Meet your next self-care favourites. Indulgent body care and skincare that turn everyday rituals into moments of joy, confidence, and well-deserved luxury. A little time for yourself, a little love for your skin."}</p>
        <div className={styles.actions}>
          <ButtonLink href={href("shop")}>{label("shop")}</ButtonLink>
          <Link href={href("offers")} className={styles.offers}>
            {label("offers")}
            <picture>
              <source media="(max-width: 767px)" srcSet={ar ? "/arrow-mobile-ar.svg" : "/arrow-mobile.svg"} />
              <Image src={ar ? "/arrow-ar.svg" : "/arrow.svg"} width={24} height={24} alt="" />
            </picture>
          </Link>
        </div>
      </div>
    </section>
  );
}
