import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/navigation/Navbar";
import { Related } from "@/components/sections/product/Related";
import { site } from "@/components/site";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { BagView } from "./_components/BagView";
import styles from "./page.module.css";

export async function generateMetadata({ params }: PageProps<"/[locale]/bag">): Promise<Metadata> {
  const { locale } = await params;
  return { title: `${site(locale === "ar" ? "ar" : "en").label("bag")} | Ladeena` };
}

export default async function BagPage({ params }: PageProps<"/[locale]/bag">) {
  const { locale } = await params;
  if (locale !== "en" && locale !== "ar") notFound();
  const { ar, label } = site(locale);
  return (
    <main className={styles.page}>
      <Navbar locale={locale} />
      <div className={styles.inner}>
        <Breadcrumbs locale={locale} current={label("bag")} />
        <h1 className={styles.title}><strong>{ar ? "حقيبة" : "Shopping"}</strong> {ar ? "التسوق" : "Bag"}</h1>
        <BagView locale={locale} />
      </div>
      <Related locale={locale} />
    </main>
  );
}
