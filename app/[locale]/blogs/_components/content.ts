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
      title: "فن الاسترخاء المسائي\nكيف تختارين رائحة وملمسًا يناسبانكِ قبل النوم؟",
      alt: "عبوة لادينه وردية على طاولة خشبية مع حذاء ساتان ولآلئ وأقراط",
      excerpt: "في آخر اليوم، قد تكفيكِ رائحة مألوفة وملمس كريم تحبّينه لتأخذي لحظة لنفسكِ. اكتشفي كيف تختارين بين خفّة اللوشن وغنى الكريم، وكيف تجمعين بين رائحة الغسول ونفحات العطر في روتين مسائي بسيط.",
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
      title: "كيف تنسّقين بين العطر وزيت الكاميليا\nفي روتين العناية اليومي؟",
      alt: "امرأة تضع زيت لادينه أمام مرآة زينة وردية تظهر فيها طفلة",
      excerpt: "أتحبّين نفحات الزهور أم تفضّلين دفء المسك؟ اكتشفي كيف تختارين عطرًا ينسجم مع رائحة زيت الكاميليا، وكيف تجرّبينهما معًا ليبقى لكل منهما حضوره.",
      summary: "خطوات بسيطة لاختيار عطر ينسجم مع زيت الكاميليا.",
    },
  },
} satisfies Record<string, Post>;

export const slugs = Object.keys(posts) as (keyof typeof posts)[];
export const topics: Topic[] = ["rituals", "ingredients", "wellness"];

export function blogPost(slug: string, locale: Locale) {
  if (!Object.hasOwn(posts, slug)) return;
  const key = slug as keyof typeof posts;
  const post: Post = posts[key];
  const { en, ar, ...shared } = post;
  return { ...shared, slug: key, ...(locale === "ar" ? ar : en) };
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
  {
    kicker: ["LOREM IPSU", "LOREM IPSUM DOLOR"],
    title: "Lorem ipsum dolor sit amet consectetur adipiscing elit sed",
    paragraphs: [dolor, `${fugiat} pariatur lorem ipsum`],
  },
];

const arabicSections: Record<keyof typeof posts, Section[]> = {
  "evening-unwind": [
    {
      kicker: ["العناية بالجسم", "روتين المساء"],
      title: "أيّ لحظة من يومكِ تودّين أن تطول قليلًا؟",
      paragraphs: [
        "ربما هي الدقائق التي تقضينها بعد الاستحمام، حين تلفّين شعركِ بمنشفة وتفتحين علبة الكريم. أو حين تضعين لوشن اليدين قبل أن تفتحي كتابكِ. اختاري لحظة تحبّينها أصلًا وابدئي منها.",
        "فكّري في التفاصيل التي تستمتعين بها في تلك اللحظة. هل تحبّين رائحة الصابون الخفيفة على يديكِ؟ هل تفضّلين أن يبقى ملمس الكريم قليلًا لتدلّكي به أطراف أصابعكِ؟ هذه التفاصيل تساعدكِ في اختيار ما تضعينه على رفّكِ كل مساء.",
      ],
    },
    {
      kicker: ["الرائحة والملمس", "ثلاث خطوات"],
      title: "من آخر قطرة ماء إلى آخر صفحة في كتابكِ",
      paragraphs: ["جرّبي تغيير تفصيل واحد كل مساء. بهذه الطريقة ستعرفين ما الذي استمتعتِ به وما الذي تفضّلين الاستغناء عنه."],
      points: [
        { title: "ابدئي برائحة الغسول", text: "بعد الاستحمام، انتظري لحظة قبل فتح أي عبوة أخرى. إذا أحببتِ الرائحة التي بقيت على بشرتكِ، اختاري لوشنًا برائحة خفيفة أو من العائلة العطرية نفسها." },
        { title: "اختاري القوام الذي تحبّينه", text: "إن كنتِ على وشك الإمساك بكتاب، قد يعجبكِ لوشن خفيف لا يترك أثرًا على الورق. وحين يكون لديكِ وقت أطول، جرّبي قوامًا أغنى تستمتعين بتدليكه على اليدين والقدمين." },
        { title: "اتركي اللمسة الأخيرة لمزاجكِ", text: "في بعض الليالي تكفي رائحة الكريم وحدها. وفي ليالٍ أخرى قد تحبّين إضافة نفحة من عطركِ المفضّل. انتظري قليلًا لتعرفي كيف تبدو الرائحتان معًا." },
      ],
    },
    {
      kicker: ["اختيار العطر", "نفحات المساء"],
      title: "كيف تختارين رائحة تحبّينها في نهاية اليوم؟",
      paragraphs: [
        "تذكّري رائحة ترتبط عندكِ بوقت هادئ. قد تكون رائحة الملاءات النظيفة أو زهر الياسمين في فناء البيت أو الهيل في فنجان قهوة. ابدئي بهذه الذكرى حين تتصفّحين العائلات العطرية.",
        "إذا كانت رائحة القطن أول ما خطر ببالكِ، جرّبي النفحات البودرية. ولأمسية تذكّركِ بحديقة البيت، ابحثي عن عطر زهري بسيط. ليس عليكِ استخدام العطر نفسه كل ليلة، فاختياركِ قد يتغيّر مع الفصول أو حتى مع مزاجكِ في آخر النهار.",
      ],
    },
    {
      kicker: ["وقت لكِ", "نهاية اليوم"],
      title: "روتين قصير للأمسيات المزدحمة",
      paragraphs: [
        "ضعي المنتج الذي تستخدمينه أكثر في مكان يسهل الوصول إليه. إذا كان كريم اليدين آخر ما تضعينه في المساء، احتفظي به قرب كتابكِ أو بجوار المصباح.",
        "وحين تعودين في ساعة متأخرة، اختاري خطوة واحدة فقط. خذي وقتكِ في توزيع الكريم بين أصابعكِ، واستمتعي برائحته قبل أن تغلقي العبوة.",
        "بعد بضعة أيام، لاحظي أيّ عبوة تمدّين يدكِ إليها تلقائيًا. لعلّها تحمل الرائحة التي صارت تعني لكِ أن وقت الراحة قد حان.",
      ],
    },
  ],
  "layering-scent": [
    {
      kicker: ["العطور", "زيت الكاميليا"],
      title: "تعرّفي على رائحة الزيت قبل اختيار العطر",
      paragraphs: [
        "تختلف رائحة زيت الجسم باختلاف تركيبته. قد يكون الزيت الذي اخترتِه خفيف الرائحة، وقد تلاحظين فيه نفحات من الزهور أو الفانيليا. جرّبيه بمفرده أولًا وتتبّعي الرائحة التي تبقى بعد أن يستقرّ على البشرة.",
        "اختاري بعدها عطرين من مجموعتكِ. خصّصي يومًا لكل واحد منهما حتى تمنحي كل مزيج فرصة لتجربته في أوقات مختلفة من اليوم.",
      ],
    },
    {
      kicker: ["تنسيق الروائح", "ثلاث خطوات"],
      title: "كيف تجمعين بين منتجين من دون أن تطغى رائحة أحدهما؟",
      paragraphs: ["ابدئي بالمنتج الأخف رائحةً، وحدّدي النغمة التي تريدين إبرازها قبل إضافة العطر."],
      points: [
        { title: "اختاري نغمة مشتركة", text: "إذا لاحظتِ لمسة زهرية في الزيت، جرّبي معها عطرًا فيه ورد أو ياسمين. وإذا أحببتِ إضافة شيء مختلف، جرّبي نفحة حمضية خفيفة في اليوم التالي." },
        { title: "امنحي الزيت وقتًا", text: "استخدمي زيت الجسم وفق التعليمات على العبوة. انتظري حتى يستقرّ على بشرتكِ قبل إضافة العطر، لتتمكّني من تمييز الرائحتين." },
        { title: "ابدئي برشّة واحدة", text: "جرّبي العطر على معصمكِ ثم عودي إلى رائحته بعد قليل. هل ما زلتِ تلاحظين النغمة التي أحببتِها في الزيت؟ اختاري الكمية التي تعطيكِ التوازن الذي تبحثين عنه." },
      ],
    },
    {
      kicker: ["العناية بالجسم", "تجربة الروائح"],
      title: "جرّبي العطر نفسه بطريقتين",
      paragraphs: [
        "ضعي عطركِ المعتاد وحده في يوم، وجرّبيه مع الزيت في اليوم التالي. حاولي استخدام الكمية نفسها من العطر في المرتين حتى يسهل عليكِ تمييز أثر رائحة الزيت.",
        "انتبهي إلى النغمة التي تلفت نظركِ أولًا. قد يبرز دفء المسك في إحدى التجربتين وتظهر حلاوة الزهور أكثر في الأخرى. إذا أحببتِ نفحة محددة، ابحثي عنها في وصف العطر وجرّبيها مع زيت آخر حين ترغبين في التجديد.",
      ],
    },
    {
      kicker: ["تجربتكِ", "اختياركِ اليومي"],
      title: "أيّ رائحة بقيت معكِ حتى المساء؟",
      paragraphs: [
        "سجّلي انطباعكِ عن الرائحة عند الخروج من المنزل ثم عند العودة. قد يعجبكِ عطر في لحظاته الأولى وتفضّلين عطرًا آخر بعد أن تهدأ نفحاته.",
        "إذا أحببتِ رائحة كل منتج بمفرده أكثر، يمكنكِ استخدام الزيت في روتين المساء والاحتفاظ بالعطر للصباح.",
        "وحين تجدين مزيجًا تحبّينه، دوّني اسمي المنتجين والكمية التي استخدمتِها. ستتذكّرين بسهولة كيف تعيدين التجربة في المرّة المقبلة.",
      ],
    },
  ],
};

const en = {
  crumb: "Blogs", article: "Article", lead: "Featured", rest: "Blog",
  text: "Everything you need to know about our botanical sourcing, formulation philosophy, and ritual layering.",
  editor: "Maison Ladeena Editorial", credit: "Curated by Chief Formulator • Published Oct 14", action: "Read Blog",
  filter: "Blog topics", all: "All",
  topics: { rituals: "Skin Rituals", ingredients: "Our Ingredients", wellness: "Lifestyle & Wellness" } as Record<Topic, string>,
  author: "Élodie Aurel", read: "Read",
  related: { lead: "Related", rest: "Blogs", action: "Explore All" },
  minutes: (count: number) => `${count} min read`,
};

const ar: typeof en = {
  crumb: "المدونة", article: "مقال", lead: "مقال", rest: "مميّز",
  text: "تعرّفي على مصادر مكوّناتنا النباتية، وكيف نختار تركيباتنا، وأفضل الطرق لتنسيق منتجات العناية.",
  editor: "دار لادينه للنشر", credit: "إعداد فريق تطوير التركيبات • نُشر في ١٤ أكتوبر", action: "اقرئي المقال",
  filter: "مواضيع المدونة", all: "الكل",
  topics: { rituals: "العناية بالبشرة", ingredients: "مكوناتنا", wellness: "نمط الحياة والعافية" },
  author: "إيلودي أوريل", read: "اقرئي",
  related: { lead: "مقالات", rest: "ذات صلة", action: "عرض الكل" },
  minutes: count => `${count} دقائق للقراءة`,
};

export const blogCopy = (locale: Locale) => locale === "ar" ? ar : en;
export const articleSections = (locale: Locale, slug: keyof typeof posts) => locale === "ar" ? arabicSections[slug] : sections;
