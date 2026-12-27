import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import type { Localized } from "@/components/site";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { productCopy } from "./content";
import { Gallery } from "./Gallery";
import { Reassurance } from "./Reassurance";
import styles from "./ProductOverview.module.css";

type Props = Localized & {
  trail: { href: string; label: string }[];
  crumb: string;
  title: string;
  price: number;
  art?: { image: StaticImageData; alt: string };
  store?: boolean;
  children: ReactNode;
};

export function ProductOverview({ locale, trail, crumb, title, price, art, store, children }: Props) {
  const copy = productCopy(locale);
  return (
    <>
      <Breadcrumbs locale={locale} trail={trail} current={crumb} className={styles.crumbs} />
      <div className={styles.overview} data-card={Boolean(art)}>
        <Gallery locale={locale} art={art} />
        <div className={styles.buy}>
          <header className={styles.header}>
            <h1>{title}</h1>
            <p className={styles.tagline}>{art ? copy.giftCard.tagline : copy.tagline}</p>
            <div className={styles.rating}>
              <span role="img" aria-label="5">
                {[0, 1, 2, 3, 4].map(i => <Image key={i} src="/product/star.svg" width={13.3333} height={12.6667} alt="" />)}
              </span>
              <Link href="#reviews">{copy.rating}</Link>
            </div>
            <p className={styles.price}>{price.toFixed(2)} {copy.currency}</p>
          </header>
          {children}
          <Reassurance locale={locale} store={store} />
        </div>
      </div>
    </>
  );
}
