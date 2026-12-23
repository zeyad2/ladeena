import Image from "next/image";
import Link from "next/link";
import { Hero } from "@/components/sections/Hero";
import { site, type Localized } from "@/components/site";
import { ButtonLink } from "@/components/ui/ButtonLink";
import styles from "./HeroSection.module.css";

export function HeroSection({ locale }: Localized) {
  const { ar, href, label } = site(locale);
  return (
    <Hero locale={locale} id="welcome" tone="heavy"
      title={ar ? ["يا هلا", "بأيام إشراقتك"] : ["Welcome to", "Your Glow Era"]}
      text={ar
        ? "تعرّفي على مفضّلاتك الجديدة للعناية بنفسك. عناية بالبشرة والجسم تحوّل روتينك اليومي للحظات ثقة ورفاهية تستاهلينها. شويّة وقت لك، وشويّة حب لبشرتك."
        : "Meet your next self-care favourites. Indulgent body care and skincare that turn everyday rituals into moments of joy, confidence, and well-deserved luxury. A little time for yourself, a little love for your skin."}>
      <ButtonLink href={href("shop")}>{label("shop")}</ButtonLink>
      <Link href={href("offers")} className={styles.offers}>
        {label("offers")}
        <picture>
          <source media="(max-width: 767px)" srcSet={ar ? "/arrow-mobile-ar.svg" : "/arrow-mobile.svg"} />
          <Image src={ar ? "/arrow-ar.svg" : "/arrow.svg"} width={24} height={24} alt="" />
        </picture>
      </Link>
    </Hero>
  );
}
