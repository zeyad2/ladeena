"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import serum from "@/public/home/product-serum.png";
import { site, type Localized } from "@/components/site";
import { productCopy } from "./productCopy";
import styles from "./ProductCard.module.css";

type Props = Localized & { tag: "sale" | "best"; sizes: boolean };

export function ProductCard({ locale, tag, sizes }: Props) {
  const { href } = site(locale);
  const copy = productCopy(locale);
  const [saved, setSaved] = useState(false);
  return (
    <article className={styles.card}>
      <div className={styles.media}>
        <span className={styles.art}><Image src={serum} alt="" fill sizes="(max-width: 767px) 230px, 421px" /></span>
        <span className={styles.tag}>{tag === "sale" ? copy.sale : copy.best}</span>
        <button type="button" className={styles.heart} aria-label={copy.wish} aria-pressed={saved}
          onClick={() => setSaved(value => !value)}>
          <Image src="/home/heart.svg" width={24} height={24} alt="" />
        </button>
      </div>
      <h3><Link href={`/${locale}/products/body-lotion`}>{copy.name}{locale === "en" && <span className={styles.suffix}> - 125ml</span>}</Link></h3>
      <p className={styles.note}>{copy.note}</p>
      {sizes ?
        <label className={styles.size}>
          <span>{copy.size}</span>
          <select defaultValue={copy.sizes[0]}>{copy.sizes.map(size => <option key={size}>{size}</option>)}</select>
        </label> :
        <p className={styles.single}><span>{copy.oneSize}</span>{copy.volume}</p>}
      <p className={styles.price}><span>{copy.price}</span><s>{copy.price}</s></p>
      <Link href={href("bag")} className={styles.add}>{copy.add}</Link>
    </article>
  );
}
