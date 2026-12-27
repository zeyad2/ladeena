import Image, { type StaticImageData } from "next/image";
import bags from "@/public/corporate/bags.jpg";
import giftBoxes from "@/public/corporate/gift-boxes.jpg";
import party from "@/public/corporate/party.jpg";
import pouches from "@/public/corporate/pouches.jpg";
import street from "@/public/corporate/street.png";
import type { Localized } from "@/components/site";
import { CenteredRail } from "@/components/ui/CenteredRail";
import { enquiryCopy } from "./content";
import styles from "./Moments.module.css";

type Photo = { image: StaticImageData; notched?: "always" | "mobile"; mobile?: string };

const photos: Photo[] = [
  { image: giftBoxes },
  { image: street, notched: "always", mobile: "/corporate/street-mobile.png" },
  { image: party },
  { image: pouches, notched: "mobile", mobile: "/corporate/pouches-mobile.png" },
  { image: bags },
];

export function Moments({ locale }: Localized) {
  const copy = enquiryCopy(locale).moments;
  return (
    <div className={styles.section}>
      <CenteredRail dir="ltr" centerDesktop className={styles.strip} label={copy.label}>
        {photos.map((photo, i) => (
          <li key={photo.image.src} className={styles.item}>
            <figure className={styles.photo} data-notched={photo.notched ?? "never"}>
              <picture>
                {photo.mobile && <source media="(max-width: 767px)" srcSet={photo.mobile} />}
                <Image src={photo.image} alt={copy.alts[i]} fill sizes="(max-width: 767px) 147px, (max-width: 1024px) 200px, 20vw" />
              </picture>
            </figure>
          </li>
        ))}
      </CenteredRail>
    </div>
  );
}
