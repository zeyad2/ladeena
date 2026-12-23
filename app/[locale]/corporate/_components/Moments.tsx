"use client";

import Image, { type StaticImageData } from "next/image";
import { useLayoutEffect, useRef } from "react";
import bags from "@/public/corporate/bags.jpg";
import giftBoxes from "@/public/corporate/gift-boxes.jpg";
import party from "@/public/corporate/party.jpg";
import pouches from "@/public/corporate/pouches.jpg";
import street from "@/public/corporate/street.png";
import type { Localized } from "@/components/site";
import { corporateCopy } from "./content";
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
  const copy = corporateCopy(locale).moments;
  const strip = useRef<HTMLUListElement>(null);

  useLayoutEffect(() => {
    const node = strip.current;
    if (node && matchMedia("(max-width: 767px)").matches) node.scrollLeft = (node.scrollWidth - node.clientWidth) / 2;
  }, []);

  return (
    <div className={styles.section}>
      <ul ref={strip} className={styles.strip} dir="ltr" tabIndex={0} aria-label={copy.label}>
        {photos.map((photo, i) => (
          <li key={photo.image.src} className={styles.item}>
            <figure className={styles.photo} data-notched={photo.notched ?? "never"}>
              <picture>
                {photo.mobile && <source media="(max-width: 767px)" srcSet={photo.mobile} />}
                <Image src={photo.image} alt={copy.alts[i]} fill sizes="(max-width: 767px) 147px, 278px" />
              </picture>
            </figure>
          </li>
        ))}
      </ul>
    </div>
  );
}
