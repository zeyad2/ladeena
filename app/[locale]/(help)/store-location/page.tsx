import { notFound } from "next/navigation";
import { StoreCard } from "@/components/sections/StoreCard";
import { HelpHead, HelpPage } from "../_components/HelpPage";

export default async function StoreLocationPage({ params }: PageProps<"/[locale]/store-location">) {
  const { locale } = await params;
  if (locale !== "en" && locale !== "ar") notFound();
  return (
    <HelpPage locale={locale} current="store-location">
      {locale === "ar" ?
        <HelpHead title={["موقع", "المتجر"]} text="تفضلوا بزيارتنا في أي من مواقعنا الخمسة المنتشرة في الرياض، المملكة العربية السعودية." /> :
        <HelpHead title={["Store", "location"]} text="Visit us at any of our five locations across Riyadh, Saudi Arabia." />}
      <StoreCard locale={locale} />
    </HelpPage>
  );
}
