import { notFound } from "next/navigation";
import { Navbar } from "@/components/navigation/Navbar";
import { CatalogHead } from "@/components/sections/CatalogHead";
import { shopCopy } from "@/components/sections/shopContent";
import { menus } from "@/components/site";
import { Enquiry } from "./_components/Enquiry";
import { Features } from "./_components/Features";
import { Intro } from "./_components/Intro";
import { Moments } from "./_components/Moments";
import styles from "./page.module.css";

export default async function CorporatePage({ params }: PageProps<"/[locale]/corporate">) {
  const { locale } = await params;
  if (locale !== "en" && locale !== "ar") notFound();
  return (
    <main className={styles.page}>
      <Navbar locale={locale} />
      <CatalogHead locale={locale} tabs={["gifts", ...menus.gifts]} allLabel={shopCopy(locale).all} active="corporate" />
      <Intro locale={locale} />
      <Moments locale={locale} />
      <Features locale={locale} />
      <Enquiry locale={locale} />
    </main>
  );
}
