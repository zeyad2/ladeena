import { notFound } from "next/navigation";
import { CorporatePage } from "./_components/CorporatePage";

export default async function Page({ params }: PageProps<"/[locale]/corporate">) {
  const { locale } = await params;
  if (locale !== "en" && locale !== "ar") notFound();
  return <CorporatePage locale={locale} />;
}
