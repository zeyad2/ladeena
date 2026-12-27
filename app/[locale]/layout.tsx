import type { Metadata } from "next";
import localFont from "next/font/local";
import { notFound } from "next/navigation";
import { FooterSection } from "@/components/sections/FooterSection";
import { ChatButton } from "@/components/navigation/ChatButton";
import { OfferBanner } from "@/components/navigation/OfferBanner";
import "../globals.css";

const satoshi = localFont({
  src: [
    { path: "../fonts/satoshi-400.woff2", weight: "400" },
    { path: "../fonts/satoshi-500.woff2", weight: "500" },
    { path: "../fonts/satoshi-700.woff2", weight: "700" },
  ],
  variable: "--satoshi",
  display: "swap",
});

const jakarta = localFont({
  src: "../fonts/plus-jakarta-sans.woff2",
  weight: "200 800",
  variable: "--jakarta",
  display: "swap",
  adjustFontFallback: false,
  preload: false,
});

export async function generateMetadata({ params }: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  return locale === "ar" ? {
    title: "لادينه | دار الجمال",
    description: "اكتشفي منتجات لادينه للعناية بالجسم والبشرة والعطور والهدايا.",
  } : {
    title: "Ladeena | House of Beauty",
    description: "Discover Ladeena body care, skincare, perfumes and gifts.",
  };
}

export function generateStaticParams() {
  return [{ locale: "en" }, { locale: "ar" }];
}

export default async function Layout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (locale !== "en" && locale !== "ar") notFound();
  return (
    <html lang={locale} dir={locale === "ar" ? "rtl" : "ltr"} className={`${satoshi.variable} ${jakarta.variable}`}>
      <body>
        <OfferBanner locale={locale} />
        {children}
        <FooterSection locale={locale} />
        <ChatButton locale={locale} />
      </body>
    </html>
  );
}
