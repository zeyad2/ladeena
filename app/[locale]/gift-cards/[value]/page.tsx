import { notFound } from "next/navigation";
import { Navbar } from "@/components/navigation/Navbar";
import { productCopy } from "@/components/sections/product/content";
import { ProductInfo } from "@/components/sections/product/ProductInfo";
import { ProductOverview } from "@/components/sections/product/ProductOverview";
import { PurchasePanel } from "@/components/sections/product/PurchasePanel";
import { Related } from "@/components/sections/product/Related";
import { Reviews } from "@/components/sections/product/Reviews";
import { giftCards } from "@/components/sections/shopContent";
import { site } from "@/components/site";
import styles from "./page.module.css";

export function generateStaticParams() {
  return (["en", "ar"] as const).flatMap(locale => giftCards.map(([value]) => ({ locale, value: String(value) })));
}

export default async function GiftCardPage({ params }: PageProps<"/[locale]/gift-cards/[value]">) {
  const { locale, value } = await params;
  const card = giftCards.find(([amount]) => String(amount) === value);
  if ((locale !== "en" && locale !== "ar") || !card) notFound();
  const [amount, image] = card;
  const copy = productCopy(locale).giftCard;
  const { href, label } = site(locale);
  return (
    <main className={styles.page}>
      <Navbar locale={locale} />
      <ProductOverview locale={locale} trail={[{ href: href("gift-cards"), label: label("gift-cards") }]} crumb={copy.crumb}
        title={copy.name} price={amount} art={{ image, alt: copy.alt(amount) }} store={false}>
        <PurchasePanel locale={locale} gift={amount} />
      </ProductOverview>
      <div className={styles.inner}><ProductInfo locale={locale} about /></div>
      <div id="reviews"><Reviews locale={locale} /></div>
      <Related locale={locale} />
    </main>
  );
}
