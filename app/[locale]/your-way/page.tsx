import { notFound } from "next/navigation";
import { Hero } from "@/components/sections/Hero";
import { StickerWord } from "@/components/sections/SectionHeading";
import { ShopRail } from "@/components/sections/ShopRail";
import { ShopResults } from "@/components/sections/ShopResults";
import { routineTiles } from "@/components/sections/shopContent";
import styles from "@/components/sections/ShopCatalog.module.css";

const text = {
  en: {
    hero: ["Your Ritual", "Your Rules"],
    body: "Find your own way to unwind, indulge, and glow. Explore beauty and body care that fit your mood and your moments, and make every ritual feel like you.",
    title: ["Ladeena", "Your", "Way"], rail: "Routines",
  },
  ar: {
    hero: ["روتينك", "على كيفك"],
    body: "خذي راحتك، اهتمّي بنفسك، وعيشي إشراقتك على طريقتك. اكتشفي عناية بجمالك وجسمك تناسب مزاجك ولحظاتك، وخلّي كل لحظة عناية تشبهك.",
    title: ["لادينه", "على", "طريقتك"], rail: "الروتينات",
  },
} as const;

export default async function YourWayPage({ params }: PageProps<"/[locale]/your-way">) {
  const { locale } = await params;
  if (locale !== "en" && locale !== "ar") notFound();
  const { hero, body, title, rail } = text[locale];
  return (
    <main className="bg-white">
      <Hero locale={locale} id="your-way" title={hero} text={body} />
      <section className={styles.intro} aria-labelledby="routines">
        <div className={styles.card}>
          <h2 id="routines" className={`${styles.title} ${styles.upright}`}>
            <strong>{title[0]}</strong>
            <span className={styles.rest}>{title[1]} <StickerWord low>{title[2]}</StickerWord></span>
          </h2>
          <ShopRail locale={locale} tiles={routineTiles(locale)} label={rail} />
        </div>
      </section>
      <ShopResults locale={locale} kind="routine" />
    </main>
  );
}
