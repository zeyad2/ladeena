import { notFound } from "next/navigation";
import { GiftsCatalog } from "@/components/sections/GiftsCatalog";

export default async function GiftsPage({ params }: PageProps<"/[locale]/gifts">) {
  const { locale } = await params;
  if (locale !== "en" && locale !== "ar") notFound();
  return <GiftsCatalog locale={locale} />;
}
