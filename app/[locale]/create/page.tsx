import { notFound } from "next/navigation";
import { Navbar } from "@/components/navigation/Navbar";
import { Features } from "@/components/sections/enquiry/Features";
import { Intro } from "@/components/sections/enquiry/Intro";
import { Moments } from "@/components/sections/enquiry/Moments";
import styles from "@/components/sections/enquiry/page.module.css";
import { site } from "@/components/site";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { CreateForm } from "./_components/CreateForm";
import own from "./page.module.css";

const copy = {
  en: {
    lead: "Create", rest: "With", word: "Ladeena", brand: "Ladeena",
    body: [
      "Create with Ladeena is for creators and influencers who want to share the beauty rituals they love. Show your community how Ladeena fits into your everyday routine, in your own voice.",
      "Tell us a little about yourself and what you’d like to create together.",
    ],
  },
  ar: {
    lead: "ابتكري", rest: "مع", word: "لادينه", brand: "لادينه",
    body: [
      "ابتكري مع لادينه مبادرة لصنّاع المحتوى والمؤثّرين الذين يرغبون في مشاركة طقوس الجمال التي يحبّونها. شاركوا متابعيكم، بأسلوبكم الخاص، كيف تندمج لادينه في روتينكم اليومي.",
      "أخبرونا قليلًا عن أنفسكم وعمّا تودّون إبداعه معنا.",
    ],
  },
};

export default async function CreatePage({ params }: PageProps<"/[locale]/create">) {
  const { locale } = await params;
  if (locale !== "en" && locale !== "ar") notFound();
  return (
    <main className={styles.page}>
      <div className={styles.hero}>
        <Navbar locale={locale} />
        <Breadcrumbs locale={locale} current={site(locale).label("create")} className={styles.crumbs} />
        <Intro id="create-title" copy={copy[locale]} className={own.intro} boldOnce />
      </div>
      <Moments locale={locale} />
      <Features locale={locale} />
      <CreateForm locale={locale} />
    </main>
  );
}
