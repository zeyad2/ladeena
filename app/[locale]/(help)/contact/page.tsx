import { notFound } from "next/navigation";
import { ContactInfo } from "@/components/sections/ContactInfo";
import { HelpHead, HelpPage } from "../_components/HelpPage";
import { ContactForm } from "./_components/ContactForm";

export default async function ContactPage({ params }: PageProps<"/[locale]/contact">) {
  const { locale } = await params;
  if (locale !== "en" && locale !== "ar") notFound();
  return (
    <HelpPage locale={locale} current="contact" aside={<ContactInfo locale={locale} />}>
      {locale === "ar" ?
        <HelpHead title={["اتصل بنا"]} text="أدخلي بياناتكِ وسيتواصل معك فريقنا قريباً." /> :
        <HelpHead title={["Contact", "Us"]} text="Fill in your details and our team will get back to you shortly." />}
      <ContactForm locale={locale} />
    </HelpPage>
  );
}
