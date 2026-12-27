import { notFound } from "next/navigation";
import { CorporatePage } from "../corporate/_components/CorporatePage";

export default async function PartnershipPage({ params }: PageProps<"/[locale]/partnership">) {
  const { locale } = await params;
  if (locale !== "en" && locale !== "ar") notFound();
  return <CorporatePage locale={locale} partnership />;
}
