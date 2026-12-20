import { notFound } from "next/navigation";
import { AboutSection } from "./_components/AboutSection";
import { BestSellerSection } from "./_components/BestSellerSection";
import { CategorySection } from "./_components/CategorySection";
import { GiftsSection } from "./_components/GiftsSection";
import { GlowBanner } from "./_components/GlowBanner";
import { HeroSection } from "./_components/HeroSection";
import { OffersSection } from "./_components/OffersSection";
import { PerksSection } from "./_components/PerksSection";
import { RitualSection } from "./_components/RitualSection";
import { ScentSection } from "./_components/ScentSection";
import { SpendSection } from "./_components/SpendSection";
import home from "./_components/home.module.css";

export default async function Home({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  if (locale !== "ar" && locale !== "en") notFound();
  return (
    <main>
      <HeroSection locale={locale} />
      <div className={home.stack}>
        <CategorySection locale={locale} />
        <OffersSection locale={locale} />
        <BestSellerSection locale={locale} />
        <ScentSection locale={locale} />
        <GlowBanner locale={locale} />
        <RitualSection locale={locale} />
        <SpendSection locale={locale} />
        <PerksSection locale={locale} />
        <AboutSection locale={locale} />
        <GiftsSection locale={locale} />
      </div>
    </main>
  );
}
