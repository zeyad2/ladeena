import { notFound } from "next/navigation";
import { YourWay } from "@/components/sections/YourWay";

export default async function YourWayPage({ params }: PageProps<"/[locale]/your-way">) {
  const { locale } = await params;
  if (locale !== "en" && locale !== "ar") notFound();
  return <YourWay locale={locale} />;
}
