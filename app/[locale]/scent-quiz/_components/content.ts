import type { StaticImageData } from "next/image";
import type { Locale } from "@/components/site";
import clean from "@/public/quiz/clean.jpg";
import daytime from "@/public/quiz/daytime.jpg";
import elegant from "@/public/quiz/elegant.jpg";
import grace from "@/public/quiz/grace.jpg";
import haifa from "@/public/quiz/haifa.jpg";
import lace from "@/public/quiz/lace.jpg";
import light from "@/public/quiz/light.jpg";
import marilyn from "@/public/quiz/marilyn.jpg";
import pinkCloud from "@/public/quiz/pink-cloud.jpg";
import playful from "@/public/quiz/playful.jpg";
import powder from "@/public/quiz/powder.jpg";
import rich from "@/public/quiz/rich.jpg";
import riviera from "@/public/quiz/riviera.jpg";
import shower from "@/public/quiz/shower.jpg";
import soft from "@/public/quiz/soft.jpg";
import soul from "@/public/quiz/soul.jpg";
import sweet from "@/public/quiz/sweet.jpg";
import warm from "@/public/quiz/warm.jpg";

type Text = Record<Locale, string>;
type Match = { lead: Text; text: Text; scents: { name: Text; image: StaticImageData }[] };
type Option<T> = { id: string; label: Text; image: StaticImageData; next: T };
export type Question<T> = { title: Text; options: Option<T>[] };

const when: Question<Match> = {
  title: { en: "When will you wear it ?", ar: "متى تضعين العطر؟" },
  options: [
    {
      id: "daytime", image: daytime, label: { en: "Daytime and\noutings", ar: "أثناء النهار\nوعند الخروج" },
      next: {
        lead: { en: "Made for sunny plans", ar: "رفيقك في الأيام المشمسة" },
        text: { en: "Light, fresh and easy to take wherever the day goes.", ar: "خفيف ومنعش ويسهل حمله أينما يأخذك يومك." },
        scents: [
          { image: riviera, name: { en: "Ladeena\nRiviera", ar: "لادينه\nريفييرا" } },
        ],
      },
    },
    {
      id: "shower", image: shower, label: { en: "After the shower,\nevery day", ar: "بعد الاستحمام،\nكل يوم" },
      next: {
        lead: { en: "That just-showered feeling", ar: "انتعاش ما بعد الاستحمام" },
        text: { en: "Clean and gentle, for an everyday ritual you'll look forward to.", ar: "عطر نقي ولطيف، لطقس يومي تتطلعين إليه." },
        scents: [
          { image: powder, name: { en: "Touch of\nPowder", ar: "لمسة من\nالبودرة" } },
          { image: clean, name: { en: "Clean", ar: "نقاء" } },
        ],
      },
    },
  ],
};

const style: Question<Match> = {
  title: { en: "Which is more you ?", ar: "أيّ طابع يشبهك أكثر؟" },
  options: [
    {
      id: "elegant", image: elegant, label: { en: "Elegant and\nclassic", ar: "أنيق\nوكلاسيكي" },
      next: {
        lead: { en: "Timeless, like you", ar: "أناقة لا يطويها الزمن، مثلكِ" },
        text: { en: "Soft, graceful scents with a classic touch.", ar: "روائح ناعمة وأنيقة بلمسة كلاسيكية." },
        scents: [
          { image: marilyn, name: { en: "Marilyn", ar: "مارلين" } },
          { image: grace, name: { en: "Grace", ar: "رِقّة" } },
        ],
      },
    },
    {
      id: "playful", image: playful, label: { en: "Playful and\nbright", ar: "مرح\nومشرق" },
      next: {
        lead: { en: "A little bit playful", ar: "لمسة من المرح" },
        text: { en: "Soft and bright, to lift your mood with every spray.", ar: "عطر ناعم ومشرق يبهجكِ مع كل رشة." },
        scents: [
          { image: pinkCloud, name: { en: "Pink Cloud", ar: "سحابة وردية" } },
        ],
      },
    },
  ],
};

const depth: Question<Match> = {
  title: { en: "Sweet or Rich ?", ar: "حلو أم غني؟" },
  options: [
    {
      id: "sweet", image: sweet, label: { en: "Sweet, close to\nthe skin", ar: "حلو،\nيبقى قريبًا من البشرة" },
      next: {
        lead: { en: "Your sweet secret", ar: "سرّكِ الحلو" },
        text: { en: "Warm sweetness that stays close, for those who come near.", ar: "حلاوة دافئة تبقى قريبة، لا يلاحظها إلا من يقترب منكِ." },
        scents: [
          { image: soul, name: { en: "Soul", ar: "روح" } },
          { image: lace, name: { en: "She Wears\nLace", ar: "ترتدي\nالدانتيل" } },
        ],
      },
    },
    {
      id: "rich", image: rich, label: { en: "Rich, for\nevenings", ar: "غني،\nيناسب الأمسيات" },
      next: {
        lead: { en: "Own the evening", ar: "تألّقي هذا المساء" },
        text: { en: "Rich and warm, for nights when you want to be remembered.", ar: "عطر غني ودافئ، لليالٍ تتركين فيها أثرًا لا يُنسى." },
        scents: [
          { image: haifa, name: { en: "Haifa", ar: "هيفاء" } },
        ],
      },
    },
  ],
};

export const first: Question<Question<Match>> = {
  title: { en: "How do you like your Scent ?", ar: "كيف تفضّلين عطركِ؟" },
  options: [
    { id: "light", image: light, label: { en: "Light and\nFresh", ar: "خفيف\nومنعش" }, next: when },
    { id: "soft", image: soft, label: { en: "Soft and\nFeminine", ar: "ناعم\nوأنثوي" }, next: style },
    { id: "warm", image: warm, label: { en: "Warm and\nnoticeable", ar: "دافئ\nولافت" }, next: depth },
  ],
};

export const quizCopy = {
  en: {
    title: ["Scent", "Quiz"], intro: ["Two quick questions,", "and we'll match you with a scent that feels like you."],
    start: "Start Quiz", next: "Next", submit: "Submit", loading: "Loading Results",
    match: ["Your", "Match"], try: "Try:", shop: "Shop Now", all: "Shop All", again: "Start over",
  },
  ar: {
    title: ["اكتشفي", "عطرك"], intro: ["سؤالان سريعان،", "وسنختار لك عطرًا يشبهك."],
    start: "ابدئي الاختبار", next: "التالي", submit: "إرسال", loading: "تحميل النتائج",
    match: ["يليق", "بكِ"], try: "جرّبي:", shop: "تسوّقي الآن", all: "تسوّقي الكل", again: "إعادة",
  },
};
