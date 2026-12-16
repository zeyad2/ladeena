import { notFound } from "next/navigation";
import { HeroSection } from "./_components/HeroSection";

export default async function Home({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  if (locale !== "ar" && locale !== "en") notFound();
  return <main><HeroSection locale={locale} /></main>;
}
