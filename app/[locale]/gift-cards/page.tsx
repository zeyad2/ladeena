import { notFound } from "next/navigation";
import { Navbar } from "@/components/navigation/Navbar";
import { CatalogHead } from "@/components/sections/CatalogHead";
import { ShopResults } from "@/components/sections/ShopResults";
import { shopCopy } from "@/components/sections/shopContent";
import { menus, site } from "@/components/site";
import styles from "./page.module.css";

export default async function GiftCardsPage({ params }: PageProps<"/[locale]/gift-cards">) {
  const { locale } = await params;
  if (locale !== "en" && locale !== "ar") notFound();
  return (
    <main className={styles.page}>
      <Navbar locale={locale} />
      <h1 className="sr-only">{site(locale).label("gift-cards")}</h1>
      <CatalogHead locale={locale} tabs={["gifts", ...menus.gifts]} allLabel={shopCopy(locale).all} active="gift-cards" />
      <div className={styles.results}><ShopResults locale={locale} kind="gift" /></div>
    </main>
  );
}
