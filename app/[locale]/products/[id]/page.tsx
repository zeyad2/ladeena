import { notFound } from "next/navigation";
import { Navbar } from "@/components/navigation/Navbar";
import { ClubSection } from "@/components/sections/club/ClubSection";
import { price, productCopy, productIds } from "@/components/sections/product/content";
import { ProductInfo } from "@/components/sections/product/ProductInfo";
import { ProductOverview } from "@/components/sections/product/ProductOverview";
import { PurchasePanel } from "@/components/sections/product/PurchasePanel";
import { Related } from "@/components/sections/product/Related";
import { Reviews } from "@/components/sections/product/Reviews";
import { site } from "@/components/site";
import { Bundle } from "./_components/Bundle";
import styles from "./page.module.css";

export function generateStaticParams() {
  return (["en", "ar"] as const).flatMap(locale => productIds.map(id => ({ locale, id })));
}

export default async function ProductPage({ params }: PageProps<"/[locale]/products/[id]">) {
  const { locale, id } = await params;
  if ((locale !== "en" && locale !== "ar") || !productIds.some(known => known === id)) notFound();
  const copy = productCopy(locale);
  const { href, label } = site(locale);
  return (
    <main className={styles.page}>
      <Navbar locale={locale} />
      <ProductOverview locale={locale} trail={[{ href: href("shop"), label: label("shop") }]} crumb={copy.name} title={copy.name} price={price}>
        <PurchasePanel locale={locale} />
      </ProductOverview>
      <div className={styles.inner}><ProductInfo locale={locale} /></div>
      <div className={`${styles.inner} ${styles.bundle}`}><Bundle locale={locale} /></div>
      <div id="reviews"><Reviews locale={locale} /></div>
      {locale === "en" && <ClubSection locale={locale} />}
      <Related locale={locale} />
    </main>
  );
}
