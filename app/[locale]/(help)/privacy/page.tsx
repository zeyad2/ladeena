import { notFound } from "next/navigation";
import { HelpPage } from "../_components/HelpPage";
import { privacy } from "../_components/policies";
import { PolicyBody } from "../_components/PolicyBody";

export default async function PrivacyPage({ params }: PageProps<"/[locale]/privacy">) {
  const { locale } = await params;
  if (locale !== "en" && locale !== "ar") notFound();
  return (
    <HelpPage locale={locale} current="privacy">
      <PolicyBody locale={locale} policies={privacy} />
    </HelpPage>
  );
}
