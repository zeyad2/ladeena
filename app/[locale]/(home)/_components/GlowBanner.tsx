import { getImageProps } from "next/image";
import unwrap from "@/public/home/unwrap-wide.jpg";
import unwrapMobile from "@/public/home/unwrap-mobile.jpg";
import { site, type Localized } from "@/components/site";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { LoopVideo } from "@/components/ui/LoopVideo";
import { homeCopy } from "./content";
import home from "@/components/sections/blocks.module.css";
import styles from "./GlowBanner.module.css";

export function GlowBanner({ locale }: Localized) {
  const { href } = site(locale);
  const copy = homeCopy(locale).glow;
  const { props: { srcSet: desktop } } = getImageProps({ src: unwrap, alt: "", fill: true, quality: 90, sizes: "90vw" });
  const { props: { srcSet: mobile, ...image } } = getImageProps({ src: unwrapMobile, alt: "", fill: true, quality: 90, sizes: "92vw" });
  return (
    <section className={`${home.section} ${home.flush}`} aria-labelledby="glow-title">
      <div className={`${home.inner} ${styles.banner}`}>
        <picture>
          <source media="(min-width: 768px)" srcSet={desktop} sizes="90vw" />
          <img {...image} srcSet={mobile} alt="" />
        </picture>
        <LoopVideo src="/videos/unwrap.mp4" />
        <h2 id="glow-title">{copy.title[0]} <br />{copy.title[1]}</h2>
        <ButtonLink tone="dark" className={styles.action} href={href("body-care")}>{copy.action}</ButtonLink>
      </div>
    </section>
  );
}
