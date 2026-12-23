import type { Locale } from "@/components/site";

const en = {
  title: "FAQs",
  text: "Everything you need to know about our botanical sourcing, formulation philosophy, and ritual layering.",
  search: "Search", empty: "No matching questions",
  // Placeholder answer from Figma until Ladeena supplies the final copy
  answer: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip.",
  groups: [
    ["Before You Begin", ["Are Ladeena formulas safe for pregnancy and nursing?"]],
    ["Ingredients & Formulation", ["What is Ladeena’s philosophy on fragrance?", "How do I correctly sequence face oils with moisturisers?"]],
    ["How to Layer Face Oils", ["How do I perform an official patch test at home?", "What makes cold-pressed oils superior to industrial oils?"]],
  ] as [string, string[]][],
};

const ar: typeof en = {
  title: "الأسئلة الشائعة",
  text: "كل ما تحتاج لمعرفته حول مصادرنا النباتية، وفلسفة تركيباتنا، وطقوسنا في وضع الطبقات.",
  search: "بحث", empty: "لا توجد أسئلة مطابقة",
  answer: en.answer,
  groups: [
    ["قبل البدء", ["هل تركيبات لادينه آمنة أثناء الحمل والرضاعة؟"]],
    ["المكوّنات والتركيبة", ["ما هي فلسفة لادينه في مجال العطور؟", "كيف أرتب استخدام زيوت الوجه مع المرطبات بشكل صحيح؟"]],
    ["كيفية وضع زيوت الوجه على طبقات", ["كيف أقوم بإجراء اختبار حساسية رسمي في المنزل؟", "ما الذي يجعل الزيوت المعصورة على البارد أفضل من الزيوت الصناعية؟"]],
  ],
};

export const faqCopy = (locale: Locale) => (locale === "ar" ? ar : en);
