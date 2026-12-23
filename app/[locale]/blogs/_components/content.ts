import type { StaticImageData } from "next/image";
import type { Locale } from "@/components/site";
import eveningUnwind from "@/public/blogs/evening-unwind.jpg";
import layeringScent from "@/public/blogs/layering-scent.jpg";

export type Topic = "rituals" | "ingredients" | "wellness";
export type Section = {
  kicker: [string, string];
  title: string;
  paragraphs: string[];
  points?: { title: string; text: string }[];
};
type Text = { title: string; alt: string; excerpt: string; summary?: string };
type Post = { slug: string; image: StaticImageData; date: string; minutes: number; en: Text; ar: Text };

const posts = {
  "evening-unwind": {
    slug: "evening-unwind", image: eveningUnwind, date: "2025-10-14", minutes: 6,
    en: {
      title: "The Art of the Evening Unwind:\nWhy Scent & Texture Transform Sleep",
      alt: "Pink Ladeena bottle on a wooden table with satin shoes, pearls and earrings",
      excerpt: "Explore how nocturnal botanical lipids, cold-pressed bergamot, and tactile application ceremonies signal deep circadian restoration to the nervous system, preparing mind and complexion for total overnight…",
    },
    ar: {
      title: "فن الاسترخاء المسائي:\nلماذا تُغيّر الرائحة والملمس جودة النوم؟",
      alt: "عبوة لادينه وردية على طاولة خشبية مع حذاء ساتان ولآلئ وأقراط",
      excerpt: "اكتشف كيف تُشير الدهون النباتية الليلية، والبرغموت المعصور على البارد، وطقوس التطبيق اللمسية إلى استعادة عميقة للإيقاع اليومي للجهاز العصبي، مما يُهيئ العقل والبشرة لنوم هانئ طوال الليل...",
    },
  },
  "layering-scent": {
    slug: "layering-scent", image: layeringScent, date: "2025-10-14", minutes: 4,
    en: {
      title: "How to Layer Scent and Camellia Oil for 14-Hour Radiance",
      alt: "Woman applying Ladeena oil at a pink vanity while a girl smiles in the mirror",
      excerpt: "The precise technique of sealing pulse-point moisture with lipid-rich plant elixirs to preserve nuanced notes and luminous skin luminescence from dawn to…",
      summary: "The precise technique of sealing pulse-point moisture",
    },
    ar: {
      title: "كيفية وضع طبقات من العطر وزيت الكاميليا\nلإشراقة تدوم 14 ساعة",
      alt: "امرأة تضع زيت لادينه أمام مرآة زينة وردية تظهر فيها طفلة",
      excerpt: "تقنية دقيقة لحفظ رطوبة نقاط النبض\nباستخدام إكسيرات نباتية غنية بالدهون للحفاظ على نفحات عطرية دقيقة\nوإشراقة بشرة متألقة من الفجر إلى...",
      summary: "التقنية الدقيقة لعزل الرطوبة في نقاط النبض",
    },
  },
} satisfies Record<string, Post>;

export const slugs = Object.keys(posts) as (keyof typeof posts)[];
export const topics: Topic[] = ["rituals", "ingredients", "wellness"];

export function blogPost(slug: string, locale: Locale) {
  const post: Post | undefined = Object.hasOwn(posts, slug) ? posts[slug as keyof typeof posts] : undefined;
  if (!post) return;
  const { en, ar, ...shared } = post;
  return { ...shared, ...(locale === "ar" ? ar : en) };
}
export type BlogPost = NonNullable<ReturnType<typeof blogPost>>;

export const listing: { slug: keyof typeof posts; topic: Topic }[] =
  [...topics, ...topics].map(topic => ({ slug: "layering-scent", topic }));

const lorem = "lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua ut enim ad minim veniam quis nostrud";
const nisi = `${lorem} exercitation ullamco laboris nisi ut aliquip ex ea`;
const dolor = `${nisi} commodo consequat duis aute irure dolor in`;
const velit = `${dolor} reprehenderit in voluptate velit esse`;
const fugiat = `${velit} cillum dolore eu fugiat nulla`;

const sections: Section[] = [
  {
    kicker: ["LOREM IPSU", "LOREM IPSUM DOLOR"],
    title: "Lorem ipsum dolor sit amet consectetur adipiscing elit sed",
    paragraphs: [dolor, `${fugiat} pariatur lorem ipsum`],
  },
  {
    kicker: ["LOREM IPSU", "LOREM IPSUM DOLOR"],
    title: "Lorem ipsum dolor sit amet consectetur adipiscing elit",
    paragraphs: [nisi],
    points: [
      { title: "lorem ipsum dolor sit amet", text: velit },
      { title: "lorem ipsum dolor", text: fugiat },
      { title: "lorem ipsum dolor sit amet", text: `${nisi} commodo consequat duis aute` },
    ],
  },
  {
    kicker: ["LOREM IPSU", "LOREM IPSUM DOLOR"],
    title: "Lorem ipsum dolor sit amet\nconsectetur adipiscing elit sed",
    paragraphs: [lorem, dolor, `${fugiat} pariatur lorem ipsum`],
  },
];

const arabicPoints = ["لوريم إيبسوم دولور سيت أميت", "الألم نفسه", "لوريم إيبسوم دولور سيت أميت"];
const arabicSections: Section[] = sections.map(section => ({
  ...section,
  kicker: ["الكلمة نفسها", "الألم نفسه"],
  points: section.points?.map((point, i) => ({ ...point, title: arabicPoints[i] })),
}));

const en = {
  crumb: "Blogs", article: "Article", lead: "Featured", rest: "Blog",
  text: "Everything you need to know about our botanical sourcing, formulation philosophy, and ritual layering.",
  editor: "Maison Ladeena Editorial", credit: "Curated by Chief Formulator • Published Oct 18", action: "Read Blog",
  filter: "Blog topics", all: "All",
  topics: { rituals: "Skin Rituals", ingredients: "Our Ingredients", wellness: "Lifestyle & Wellness" } as Record<Topic, string>,
  author: "Élodie Aurel", read: "Read",
  related: { lead: "Related", rest: "Blogs", action: "Explore All" },
  minutes: (count: number) => `${count} min read`,
};

const ar: typeof en = {
  crumb: "المدونات", article: "مقال", lead: "أخبار", rest: "مميزة",
  text: "كل ما تحتاج لمعرفته حول مصادرنا النباتية، وفلسفة تركيباتنا، وطقوسنا في وضع الطبقات.",
  editor: "دار لادينه للنشر", credit: "إعداد كبير المصممين • نُشر في ١٨ أكتوبر", action: "اقرأ المنشور",
  filter: "مواضيع المدونة", all: "الجميع",
  topics: { rituals: "طقوس الجلد", ingredients: "مكوناتنا", wellness: "نمط الحياة والعافية" },
  author: "إيلودي أوريل", read: "اقرأ",
  related: { lead: "أخبار", rest: "ذات صلة", action: "استكشف الكل" },
  minutes: count => `قراءة ${count} دقائق`,
};

export const blogCopy = (locale: Locale) => locale === "ar" ? ar : en;
export const articleSections = (locale: Locale) => locale === "ar" ? arabicSections : sections;
