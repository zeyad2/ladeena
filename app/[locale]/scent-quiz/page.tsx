import { notFound } from "next/navigation";
import { Navbar } from "@/components/navigation/Navbar";
import { site } from "@/components/site";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Quiz } from "./_components/Quiz";
import styles from "./page.module.css";

export default async function ScentQuizPage({ params }: PageProps<"/[locale]/scent-quiz">) {
  const { locale } = await params;
  if (locale !== "en" && locale !== "ar") notFound();
  return (
    <main className={styles.page}>
      <Navbar locale={locale} />
      <Breadcrumbs locale={locale} current={site(locale).label("scent-quiz")} className={styles.crumbs} />
      <Quiz locale={locale} />
    </main>
  );
}
