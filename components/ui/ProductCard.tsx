"use client";

import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { useState } from "react";
import serum from "@/public/home/product-serum.png";
import { site, type Localized } from "@/components/site";
import { productCopy } from "./productCopy";
import styles from "./ProductCard.module.css";

type Props = Localized & {
  tag?: "sale" | "best";
  sizes?: boolean;
  art?: { image: StaticImageData; alt: string };
  href?: string;
};

export function ProductCard({ locale, tag, sizes, art, href = `/${locale}/products/body-lotion` }: Props) {
  const { href: page } = site(locale);
  const copy = productCopy(locale);
  const [saved, setSaved] = useState(false);
  return (
    <article className={styles.card}>
      <div className={styles.media}>
        {art ?
          <Image src={art.image} alt={art.alt} fill className="object-cover" sizes="(max-width: 767px) 50vw, 421px" /> :
          <span className={styles.art}><Image src={serum} alt="" fill sizes="(max-width: 767px) 230px, 421px" /></span>}
        {tag && <span className={styles.tag}>{tag === "sale" ? copy.sale : copy.best}</span>}
        <button type="button" className={styles.heart} aria-label={copy.wish} aria-pressed={saved}
          onClick={() => setSaved(value => !value)}>
          <Image src="/home/heart.svg" width={24} height={24} alt="" />
        </button>
      </div>
      <h3><Link href={href}>{copy.name}{locale === "en" && <span className={styles.suffix}> - 125ml</span>}</Link></h3>
      <p className={styles.note}>{copy.note}</p>
      {sizes === true &&
        <label className={styles.size}>
          <span>{copy.size}</span>
          <select defaultValue={copy.sizes[0]}>{copy.sizes.map(size => <option key={size}>{size}</option>)}</select>
        </label>}
      {sizes === false &&
        <p className={styles.single}><span>{copy.oneSize}</span>{copy.volume}</p>}
      <p className={styles.price}><span>{copy.price}</span><s>{copy.price}</s></p>
      <Link href={page("bag")} className={styles.add}>{copy.add}</Link>
    </article>
  );
}
