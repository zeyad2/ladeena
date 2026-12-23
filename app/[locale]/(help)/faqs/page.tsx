import { notFound } from "next/navigation";
import { faqCopy } from "@/components/sections/faqContent";
import { FaqList } from "@/components/sections/FaqList";
import { ContactInfo } from "../_components/ContactInfo";
import { HelpHead, HelpPage } from "../_components/HelpPage";

export default async function FaqsPage({ params }: PageProps<"/[locale]/faqs">) {
  const { locale } = await params;
  if (locale !== "en" && locale !== "ar") notFound();
  const { title, text } = faqCopy(locale);
  return (
    <HelpPage locale={locale} current="faqs" aside={<ContactInfo locale={locale} />}>
      <HelpHead title={[title]} text={text} />
      <FaqList locale={locale} searchable />
    </HelpPage>
  );
}
