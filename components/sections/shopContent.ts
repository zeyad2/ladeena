import type { StaticImageData } from "next/image";
import giftCard100 from "@/public/gifts/gift-card-100.png";
import giftCard200 from "@/public/gifts/gift-card-200.png";
import giftCard300 from "@/public/gifts/gift-card-300.png";
import giftCard400 from "@/public/gifts/gift-card-400.png";
import giftCard500 from "@/public/gifts/gift-card-500.png";
import giftCard1000 from "@/public/gifts/gift-card-1000.png";
import bodyButter from "@/public/shop/body-butter.jpg";
import bodyCream from "@/public/shop/body-cream.jpg";
import bodyLotion from "@/public/shop/body-lotion.jpg";
import bodyOil from "@/public/shop/body-oil.jpg";
import bodySoap from "@/public/shop/body-soap.jpg";
import hairPerfume from "@/public/shop/hair-perfume.jpg";
import handCream from "@/public/shop/hand-cream.jpg";
import homeLinen from "@/public/shop/home-linen.jpg";
import khamriya from "@/public/shop/khamriya.jpg";
import mist from "@/public/shop/mist.jpg";
import musk from "@/public/shop/musk.jpg";
import perfume from "@/public/shop/perfume.jpg";
import scentClassic from "@/public/shop/scent-classic.jpg";
import scentFloralFruity from "@/public/shop/scent-floral-fruity.png";
import scentFresh from "@/public/shop/scent-fresh.jpg";
import scentOriental from "@/public/shop/scent-oriental.jpg";
import scentPowdery from "@/public/shop/scent-powdery.jpg";
import scentSweet from "@/public/shop/scent-sweet.jpg";
import floralMobile from "@/public/home/scent-floral-fruity.jpg";
import scrubMobile from "@/public/shop/scrub-mobile.jpg";
import scrub from "@/public/shop/scrub.png";
import tanOil from "@/public/shop/tan-oil.jpg";
import bride from "@/public/routines/bride.jpg";
import eid from "@/public/routines/eid.jpg";
import mum from "@/public/routines/mum.jpg";
import sensitive from "@/public/routines/sensitive.jpg";
import starter from "@/public/routines/starter.jpg";
import { labels, type Destination, type Locale } from "@/components/site";

export type ShopKind = "product" | "scent";

export type ResultsKind = ShopKind | "gift" | "routine";

export type Tile = {
  id: string;
  label: string;
  image: StaticImageData;
  mobile?: StaticImageData;
  to: Destination;
  dim?: boolean;
  notched?: boolean;
  masked?: boolean;
  top?: boolean;
  copy?: boolean;
};

const products = [
  ["mist", ["Mist", "بخاخ"], mist, "perfumes"],
  ["perfume", ["Perfume", "عطر"], perfume, "perfumes"],
  ["body-cream", ["Body Cream", "كريم للجسم"], bodyCream, "body-care"],
  ["home-linen", ["Home & Linen Spray", "بخاخ المنزل والمفروشات"], homeLinen, "perfumes", true],
  ["hair-perfume", ["Hair Perfume", "عطر للشعر"], hairPerfume, "perfumes", true],
  ["body-oil", ["Body Oil", "زيت للجسم"], bodyOil, "body-care"],
  ["musk", ["Musk", "مسك"], musk, "perfumes", true],
  ["scrub", ["Scrub", "مقشر"], scrub, "body-care", false, true],
  ["hand-cream", ["Hand Cream", "كريم لليد"], handCream, "body-care", true],
  ["khamriya", ["Khamriya", "خمرية"], khamriya, "perfumes"],
  ["tan-oil", ["Tan Oil", "زيت التسمير"], tanOil, "body-care"],
  ["body-lotion", ["Body Lotion", "لوشن للجسم"], bodyLotion, "body-care", true],
  ["body-soap", ["Body Soap", "صابون للجسم"], bodySoap, "body-care"],
  ["body-butter", ["Body Butter", "زبدة الجسم"], bodyButter, "body-care", true],
] as const;

const scents = [
  ["classic", scentClassic, true],
  ["floral", scentFloralFruity, false, true],
  ["powdery", scentPowdery, true],
  ["sweet", scentSweet, true],
  ["oriental", scentOriental, true],
  ["fresh", scentFresh, true],
] as const;

const scentNames = {
  classic: ["Classic\nFloral", "زهري\nكلاسيكي"],
  floral: ["Floral\n& Fruity", "زهري\nوفاكهي"],
  powdery: ["Powdery\n& Clean", "بودري\nونقي"],
  sweet: ["Sweet &\nWarm", "حلو ودافئ"],
  oriental: ["Oriental &\nOud", "شرقي\nوعود"],
  fresh: ["Fresh &\nSummery", "منعش\nوصيفي"],
} as const;

export function shopTiles(kind: ShopKind, locale: Locale): Tile[] {
  const i = locale === "ar" ? 1 : 0;
  if (kind === "product") {
    return products.map(([id, names, image, to, dim, notched]) =>
      ({ id, label: names[i], image, to, dim, notched, mobile: notched ? scrubMobile : undefined }));
  }
  return scents.map(([id, image, dim, notched]) =>
    ({ id, label: scentNames[id][i], image, to: id, dim, notched, mobile: notched ? floralMobile : undefined }));
}

const routines = [
  { id: "eid", image: eid }, { id: "starter", image: starter, masked: true }, { id: "mum", image: mum, top: true },
  { id: "bride", image: bride, top: true }, { id: "sensitive", image: sensitive },
] as const;
const routineNames = { eid: "تجمعات\nالعيد", starter: "مبتدئة", mum: "أم مشغولة", bride: "عروس", sensitive: "البشرة\nالحساسة" };

export function routineTiles(locale: Locale): Tile[] {
  const tiles: Tile[] = routines.map(tile =>
    ({ ...tile, to: tile.id, label: locale === "ar" ? routineNames[tile.id] : labels[tile.id][0].replace(" Gathering", "\nGathering") }));
  return [...tiles, { ...tiles[0], id: "eid-end", copy: true }];
}

const en = {
  home: "Home Page", all: "All", giftCard: "Gift Card", crumbs: "Breadcrumb", categories: "Categories", lead: "Shop", by: "By",
  rest: { product: "Product", scent: "Scent" },
  tiles: { product: "Shop by product", scent: "Shop by scent" },
  results: "Products", filters: "Filters", sort: "Sort:", active: "Active:", clear: "Clear all",
  remove: "Remove filter", view: "View", grid: "Grid view", list: "List view",
  filter: { availability: "Availability", scent: "Scent", product: "Product", price: "Price Range" },
  options: {
    availability: ["In stock", "Out of stock"],
    scent: ["Vanilla", "Rose", "Jasmine", "Peach", "Oud", "Musk"],
    price: ["Under 100 SAR", "100 - 200 SAR", "Over 200 SAR"],
  },
  sortOptions: ["Best Sellers", "Newest", "Price: low to high", "Price: high to low"],
};

const ar: typeof en = {
  home: "الصفحة الرئيسية", all: "الكل", giftCard: "بطاقة هدية", crumbs: "مسار التنقل", categories: "الفئات", lead: "تسوّقي", by: "حسب",
  rest: { product: "المنتج", scent: "الرائحة" },
  tiles: { product: "تسوّقي حسب المنتج", scent: "تسوّقي حسب الرائحة" },
  results: "المنتجات", filters: "الفلاتر", sort: "ترتيب:", active: "الفلاتر المطبّقة:", clear: "مسح الكل",
  remove: "إزالة الفلتر", view: "العرض", grid: "عرض الشبكة", list: "عرض القائمة",
  filter: { availability: "التوافر", scent: "رائحة", product: "المنتج", price: "نطاق السعر" },
  options: {
    availability: ["متوفر", "غير متوفر"],
    scent: ["فانيليا", "ورد", "ياسمين", "خوخ", "عود", "مسك"],
    price: ["أقل من 100 SAR", "100 - 200 SAR", "أكثر من 200 SAR"],
  },
  sortOptions: ["الأكثر مبيعاً", "الأحدث", "السعر: من الأقل للأعلى", "السعر: من الأعلى للأقل"],
};

export const shopCopy = (locale: Locale) => (locale === "ar" ? ar : en);

export const initialFilter = { product: { scent: 0 }, scent: { product: 8 }, gift: { product: 8 }, routine: { scent: 0 } } as const;

export const giftCards = [
  [100, giftCard100], [200, giftCard200], [300, giftCard300],
  [400, giftCard400], [500, giftCard500], [1000, giftCard1000],
] as const;
