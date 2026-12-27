import { notFound } from "next/navigation";
import { GiftsCatalog } from "@/components/sections/GiftsCatalog";

export default async function GiftCardsPage({ params }: PageProps<"/[locale]/gift-cards">) {
  const { locale } = await params;
  if (locale !== "en" && locale !== "ar") notFound();
  return <GiftsCatalog locale={locale} active="gift-cards" />;
}
