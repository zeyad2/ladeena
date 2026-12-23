import type { StaticImageData } from "next/image";
import type { Locale } from "@/components/site";
import clean from "@/public/quiz/clean.jpg";
import daytime from "@/public/quiz/daytime.jpg";
import elegant from "@/public/quiz/elegant.jpg";
import light from "@/public/quiz/light.jpg";
import playful from "@/public/quiz/playful.jpg";
import powder from "@/public/quiz/powder.jpg";
import rich from "@/public/quiz/rich.jpg";
import riviera from "@/public/quiz/riviera.jpg";
import shower from "@/public/quiz/shower.jpg";
import soft from "@/public/quiz/soft.jpg";
import sweet from "@/public/quiz/sweet.jpg";
import warm from "@/public/quiz/warm.jpg";

type Text = Record<Locale, string>;
type Match = { lead: Text; text: Text; scents: [string, StaticImageData][] };
type Option<T> = { id: string; label: Text; image: StaticImageData; next: T };
export type Question<T> = { title: Text; options: Option<T>[] };

const when: Question<Match> = {
  title: { en: "When will you wear it?", ar: "متى بتستخدمينه؟" },
  options: [
    {
      id: "daytime", image: daytime, label: { en: "Daytime\nand outings", ar: "النهار\nوالطلعات" },
      next: {
        lead: { en: "Made for sunny plans", ar: "لأيامك المشمسة" },
        text: { en: "Light, fresh and easy to take wherever the day goes.", ar: "خفيف ومنعش، يرافقك وين ما ياخذك يومك." },
        scents: [["Ladeena\nRiviera", riviera]],
      },
    },
    {
      id: "shower", image: shower, label: { en: "After the shower,\nevery day", ar: "بعد الاستحمام،\nكل يوم" },
      next: {
        lead: { en: "Made for fresh starts", ar: "لبدايات منعشة" },
        text: { en: "Light, clean and easy to wear every day.", ar: "خفيف ونظيف، ويناسبك كل يوم." },
        scents: [["Touch of\nPowder", powder], ["Clean", clean]],
      },
    },
  ],
};

const style: Question<Match> = {
  title: { en: "Which is more you?", ar: "أيهم يشبهك أكثر؟" },
  options: [
    {
      id: "elegant", image: elegant, label: { en: "Elegant and\nclassic", ar: "أنيقة\nوكلاسيكية" },
      next: {
        lead: { en: "Made for timeless moments", ar: "للحظات ما تنتسى" },
        text: { en: "Soft, feminine and effortlessly elegant.", ar: "ناعم وأنثوي، بأناقة من غير تكلّف." },
        scents: [["Marilyn", powder], ["Grace", clean]],
      },
    },
    {
      id: "playful", image: playful, label: { en: "Playful and\nbright", ar: "مرحة\nومشرقة" },
      next: {
        lead: { en: "Made for bright days", ar: "لأيامك المشرقة" },
        text: { en: "Soft, feminine and full of play.", ar: "ناعم وأنثوي، ومليان مرح." },
        scents: [["Pink Cloud", riviera]],
      },
    },
  ],
};

const depth: Question<Match> = {
  title: { en: "Sweet or rich?", ar: "حلو ولا غني؟" },
  options: [
    {
      id: "sweet", image: sweet, label: { en: "Sweet, close to\nthe skin", ar: "حلو وقريب\nمن البشرة" },
      next: {
        lead: { en: "Made to stay close", ar: "قريب منك دايم" },
        text: { en: "Warm, sweet and soft on the skin.", ar: "دافئ وحلو، وناعم على البشرة." },
        scents: [["Soul", powder], ["She Wears\nLace", clean]],
      },
    },
    {
      id: "rich", image: rich, label: { en: "Rich, for\nevenings", ar: "غني\nللأمسيات" },
      next: {
        lead: { en: "Made for evenings out", ar: "لأمسياتك المميّزة" },
        text: { en: "Warm, rich and made to be noticed.", ar: "دافئ وغني، ويلفت الانتباه." },
        scents: [["Haifa", riviera]],
      },
    },
  ],
};

export const first: Question<Question<Match>> = {
  title: { en: "How do you like your scent?", ar: "كيف تحبين عطرك؟" },
  options: [
    { id: "light", image: light, label: { en: "Light and\nFresh", ar: "خفيف\nومنعش" }, next: when },
    { id: "soft", image: soft, label: { en: "Soft and\nFeminine", ar: "ناعم\nوأنثوي" }, next: style },
    { id: "warm", image: warm, label: { en: "Warm and\nnoticeable", ar: "دافئ\nولافت" }, next: depth },
  ],
};

export const quizCopy = {
  en: {
    title: ["Scent", "Quiz"], intro: ["Two quick questions,", "and we’ll match you with a scent that feels like you."],
    start: "Start Quiz", next: "Next", result: "Result", match: ["Your", "Match"], try: "Try:", shop: "Shop Now", all: "Shop All", again: "Start over",
  },
  ar: {
    title: ["اختبار", "العطر"], intro: ["سؤالان سريعان،", "ونختار لك عطرًا يشبهك."],
    start: "ابدئي الاختبار", next: "التالي", result: "النتيجة", match: ["عطرك", "المناسب"], try: "جرّبي:", shop: "تسوق الآن", all: "تسوق الكل", again: "ابدئي من جديد",
  },
};
