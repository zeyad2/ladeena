import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { site } from "@/components/site";
import { AccountPage } from "../_components/AccountPage";

export async function generateMetadata({ params }: PageProps<"/[locale]/register">): Promise<Metadata> {
  const { locale } = await params;
  return { title: `${site(locale === "ar" ? "ar" : "en").label("register")} | Ladeena` };
}

export default async function RegisterPage({ params }: PageProps<"/[locale]/register">) {
  const { locale } = await params;
  if (locale !== "en" && locale !== "ar") notFound();
  return <AccountPage locale={locale} kind="register" />;
}
