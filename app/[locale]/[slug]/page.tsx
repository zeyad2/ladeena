import { notFound } from "next/navigation";
import { GiftsCatalog } from "@/components/sections/GiftsCatalog";
import { ShopCatalog } from "@/components/sections/ShopCatalog";
import { YourWay } from "@/components/sections/YourWay";
import { featured, labels, menus, type Destination } from "@/components/site";

function isPage(value: string): value is Destination {
  return Object.hasOwn(labels, value);
}

const includes = (group: readonly Destination[], slug: Destination) => group.includes(slug);

export default async function DestinationPage({ params }: PageProps<"/[locale]/[slug]">) {
  const { slug, locale } = await params;
  if ((locale !== "ar" && locale !== "en") || !isPage(slug)) notFound();
  if (includes([...menus.shop, ...featured], slug)) return <ShopCatalog locale={locale} kind="product" active={slug} />;
  if (slug === "scents" || includes(menus.scents, slug)) {
    return <ShopCatalog locale={locale} kind="scent" active={slug === "scents" ? undefined : slug} />;
  }
  if (slug === "gift-sets") return <GiftsCatalog locale={locale} active={slug} />;
  if (includes(menus["your-way"], slug)) return <YourWay locale={locale} />;
  notFound();
}
