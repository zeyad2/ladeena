import { notFound } from "next/navigation";
import { HelpPage } from "../_components/HelpPage";
import { shipping } from "../_components/policies";
import { PolicyBody } from "../_components/PolicyBody";

export default async function ShippingPage({ params }: PageProps<"/[locale]/shipping">) {
  const { locale } = await params;
  if (locale !== "en" && locale !== "ar") notFound();
  return (
    <HelpPage locale={locale} current="shipping">
      <PolicyBody locale={locale} policies={shipping} />
    </HelpPage>
  );
}
