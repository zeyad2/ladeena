import { notFound } from "next/navigation";
import blocks from "@/components/sections/blocks.module.css";
import { ContactInfo } from "@/components/sections/ContactInfo";
import { faqCopy } from "@/components/sections/faqContent";
import { FaqList } from "@/components/sections/FaqList";
import { Hero } from "@/components/sections/Hero";
import { ProductRail } from "@/components/sections/ProductRail";
import { ScentSection } from "@/components/sections/ScentSection";
import { SectionHeading, StickerWord } from "@/components/sections/SectionHeading";
import { StoreCard } from "@/components/sections/StoreCard";
import { site } from "@/components/site";
import { storyCopy } from "./_components/content";
import { Purpose } from "./_components/Purpose";
import { Values } from "./_components/Values";
import styles from "./page.module.css";

export default async function StoryPage({ params }: PageProps<"/[locale]/story">) {
  const { locale } = await params;
  if (locale !== "en" && locale !== "ar") notFound();
  const copy = storyCopy(locale);
  const faqs = faqCopy(locale);
  return (
    <main className={styles.page}>
      <div className={styles.hero}><Hero locale={locale} id="story" title={copy.hero} text={copy.heroText} /></div>
      <section className={styles.brand} aria-labelledby="brand-story">
        <h2 id="brand-story">
          <strong><StickerWord>{copy.brand.sticker}</StickerWord> {copy.brand.lead}</strong>
          {copy.brand.rest && <span>{copy.brand.rest}</span>}
        </h2>
        <p>{copy.brand.text}</p>
      </section>
      <Values locale={locale} />
      <Purpose locale={locale} />
      <section className={`${blocks.section} ${blocks.roomy} ${blocks.products} ${styles.products}`} aria-labelledby="story-products">
        <div className={blocks.inner}>
          <SectionHeading id="story-products" lead={copy.products.lead} rest={copy.products.rest} line={1}
            sticker={copy.products.sticker} action={{ href: site(locale).href("shop"), label: copy.products.action }} />
        </div>
        <ProductRail locale={locale} label={copy.products.label} products={[true, false, true, false, true, false, true]} />
      </section>
      <ScentSection locale={locale} />
      <section className={styles.faqs} aria-labelledby="story-faqs">
        <h2 id="story-faqs">{faqs.title}</h2>
        <p>{faqs.text}</p>
        <FaqList locale={locale} />
        <ContactInfo locale={locale} />
      </section>
      <div className={blocks.inner}><StoreCard locale={locale} small /></div>
    </main>
  );
}
