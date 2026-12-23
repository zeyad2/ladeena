import { notFound } from "next/navigation";
import { Navbar } from "@/components/navigation/Navbar";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { BlogList } from "./_components/BlogList";
import { blogCopy } from "./_components/content";
import { Featured } from "./_components/Featured";
import styles from "./page.module.css";

export default async function BlogsPage({ params }: PageProps<"/[locale]/blogs">) {
  const { locale } = await params;
  if (locale !== "en" && locale !== "ar") notFound();
  return (
    <main className={styles.page}>
      <Navbar locale={locale} />
      <Breadcrumbs locale={locale} current={blogCopy(locale).crumb} className={styles.crumbs} />
      <Featured locale={locale} />
      <BlogList locale={locale} />
    </main>
  );
}
