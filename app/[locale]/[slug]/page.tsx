import Link from "next/link";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/navigation/Navbar";
import { ShopCatalog } from "@/components/sections/ShopCatalog";
import { contact, labels, menus, site, type Destination } from "@/components/site";
import { ButtonLink } from "@/components/ui/ButtonLink";

function isPage(value: string): value is Destination {
  return Object.hasOwn(labels, value);
}

export default async function DestinationPage({ params }: PageProps<"/[locale]/[slug]">) {
  const { slug, locale } = await params;
  if ((locale !== "ar" && locale !== "en") || !isPage(slug)) notFound();
  if (slug === "shop" || slug === "scents") return <ShopCatalog locale={locale} kind={slug === "shop" ? "product" : "scent"} />;
  const { home, label, href, ar } = site(locale);
  const related = Object.entries(menus).find(([id, items]) => id === slug || items.some(item => item === slug));
  return (
    <main className="bg-powder pt-4 rounded-b-[var(--section-radius)]">
      <Navbar locale={locale} />
      <section className="flex flex-col items-center text-center px-6 py-[10svh] gap-6">
        <h1 className="text-[length:var(--text-h1)] font-bold">{label(slug)}</h1>
        {slug === "contact" ?
          <div className="flex gap-6 underline">
            <a href={contact.email}>Hello@ladeena.com</a>
            <a href={contact.whatsapp}>WhatsApp</a>
          </div>
          : <p>{ar ? "هذه الصفحة قيد الإعداد." : "This page is in progress."}</p>}
        {related && <div className="flex flex-wrap justify-center gap-4">
          {related[1].filter(id => id !== slug).map(id =>
            <Link key={id} href={href(id)} className="underline">{label(id)}</Link>)}
        </div>}
        <ButtonLink href={home}>{ar ? "الرئيسية" : "Back home"}</ButtonLink>
      </section>
    </main>
  );
}
