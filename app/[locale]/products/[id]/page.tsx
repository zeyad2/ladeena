import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/navigation/Navbar";
import { site } from "@/components/site";
import { Bundle } from "./_components/Bundle";
import { Gallery } from "./_components/Gallery";
import { ProductInfo } from "./_components/ProductInfo";
import { PurchasePanel } from "./_components/PurchasePanel";
import { Reassurance } from "./_components/Reassurance";
import { Related } from "./_components/Related";
import { Reviews } from "./_components/Reviews";
import { price, productCopy, productIds } from "./_components/content";
import styles from "./page.module.css";

export function generateStaticParams() {
  return (["en", "ar"] as const).flatMap(locale => productIds.map(id => ({ locale, id })));
}

export default async function ProductPage({ params }: PageProps<"/[locale]/products/[id]">) {
  const { locale, id } = await params;
  if ((locale !== "en" && locale !== "ar") || !productIds.some(known => known === id)) notFound();
  const copy = productCopy(locale);
  const { home, href, label } = site(locale);
  return (
    <main className={styles.page}>
      <Navbar locale={locale} />
      <nav aria-label={copy.crumbs} className={`${styles.inner} ${styles.crumbs}`}>
        <ol>
          <li><Link href={home}>{copy.home}</Link></li>
          <li aria-hidden>/</li>
          <li><Link href={href("shop")}>{label("shop")}</Link></li>
          <li aria-hidden>/</li>
          <li aria-current="page">{copy.name}</li>
        </ol>
      </nav>
      <div className={`${styles.inner} ${styles.overview}`}>
        <Gallery locale={locale} />
        <div className={styles.buy}>
          <header className={styles.header}>
            <h1>{copy.name}</h1>
            <p className={styles.tagline}>{copy.tagline}</p>
            <div className={styles.rating}>
              <span role="img" aria-label="5">
                {[0, 1, 2, 3, 4].map(i => <Image key={i} src="/product/star.svg" width={13.3333} height={12.6667} alt="" />)}
              </span>
              <Link href="#reviews">{copy.rating}</Link>
            </div>
            <p className={styles.price}>{price.toFixed(2)} {copy.currency}</p>
          </header>
          <PurchasePanel locale={locale} />
          <Reassurance locale={locale} />
        </div>
      </div>
      <div className={styles.inner}><ProductInfo locale={locale} /></div>
      <div className={`${styles.inner} ${styles.bundle}`}><Bundle locale={locale} /></div>
      <div id="reviews"><Reviews locale={locale} /></div>
      <Related locale={locale} />
    </main>
  );
}
