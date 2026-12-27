"use client";

import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { useState } from "react";
import serum from "@/public/home/product-serum.png";
import type { Localized } from "@/components/site";
import { AddToCart } from "./AddToCart";
import { productCopy } from "./productCopy";
import { SizeMenu } from "./SizeMenu";
import styles from "./ProductCard.module.css";

type Props = Localized & {
  tag?: "sale" | "best";
  sizes?: boolean;
  art?: { image: StaticImageData; alt: string; value: number };
  href?: string;
};

export function ProductCard({ locale, tag, sizes, art, href = `/${locale}/products/body-lotion` }: Props) {
  const copy = productCopy(locale);
  const [saved, setSaved] = useState(false);
  const [size, setSize] = useState(0);
  const item = art ? { kind: "card" as const, value: art.value, qty: 1 } : { kind: "serum" as const, ...(sizes && { size }), qty: 1 };
  return (
    <article className={styles.card}>
      <div className={styles.media} data-cover={Boolean(art)}>
        {art ?
          <Image src={art.image} alt={art.alt} fill className="object-cover" sizes="(max-width: 767px) 50vw, 421px" /> :
          <span className={styles.art}><Image src={serum} alt="" fill sizes="(max-width: 767px) 230px, 421px" /></span>}
        {tag && <span className={styles.tag}>{tag === "sale" ? copy.sale : copy.best}</span>}
        <button type="button" className={styles.heart} aria-label={copy.wish} aria-pressed={saved}
          onClick={() => setSaved(value => !value)}>
          <svg viewBox="0 0 24 24" aria-hidden>
            <path d="M19.011 14.0046C20.5004 12.5451 22.0099 10.7958 22.0099 8.50657C22.0099 7.0484 21.4306 5.64995 20.3996 4.61886C19.3685 3.58778 17.97 3.00852 16.5118 3.00852C14.7525 3.00852 13.5129 3.50834 12.0134 5.00781C10.514 3.50834 9.27442 3.00852 7.51505 3.00852C6.05687 3.00852 4.65842 3.58778 3.62734 4.61886C2.59626 5.64995 2.017 7.0484 2.017 8.50657C2.017 10.8058 3.51647 12.5551 5.01593 14.0046L12.0134 21.0021L19.011 14.0046Z" />
          </svg>
        </button>
      </div>
      <h3><Link href={href}>{art ? copy.giftCard : copy.name}{!art && locale === "en" && <span className={styles.suffix}> - 125ml</span>}</Link></h3>
      <p className={styles.note}>{art ? (locale === "ar" ? "لادينه" : "Ladeena") : copy.note}</p>
      {sizes === true && <SizeMenu label={copy.size} options={copy.sizes} value={size} onChange={setSize} />}
      {sizes === false &&
        <p className={styles.single}><span>{copy.oneSize}</span>{copy.volume}</p>}
      <p className={styles.price}>
        {art ? <bdi>{art.value} SAR</bdi> : <><span>{copy.price}</span><s>{copy.price}</s></>}
      </p>
      <AddToCart key={size} locale={locale} item={item} />
    </article>
  );
}
