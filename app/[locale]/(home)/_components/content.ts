import type { Locale } from "@/components/site";

export const stickers = { lilac: "#ddd9ea", pink: "#f6a5a2", sky: "#d2e5f6" };

const en = {
  category: { lead: "Shop", by: "By", rest: "Category" },
  offers: { lead: "Shop", by: "By", rest: "Offers", action: "Explore Offers" },
  best: { lead: "Shop", by: "By", rest: "Best Seller", product: "Tanning Oil", cta: "Shop Now" },
  scent: { lead: "Your Scent", rest: "Your", way: "Way", action: "Explore More" },
  glow: { title: ["Unwrap", "Your Glow"], action: "Explore Body Care" },
  ritual: {
    lead: "Ladeena", rest: "Your", way: "Way", action: "Explore More",
    text: "Discover the care you love and create a ritual that’s yours, from your first morning moment to your evening wind-down.",
    steps: ["Shower gel", "Body scrub", "Body lotion", "Body spray"],
  },
  spend: { lead: "Spend", more: "More", rest: "get your gift", order: "Order over", action: "Shop Now" },
  perks: [
    ["Free Shipping", "Order over 300 SAR"],
    ["Gift with your Card", "Order over 300 SAR"],
    ["Pay in Installments", "With Tabby and Tamara\nInterest free"],
    ["Secure Payment", "Mada, Apple Pay, Cards"],
  ],
  about: {
    lead: "About", us: "Us", action: "More About Us",
    text: "At Ladeena, we believe beauty begins with feeling good in your skin and embracing the life you create. We turn everyday beauty and body care routines into moments of self-love, wrapped in softness, femininity, and the joy of discovering something special.",
  },
  gifts: {
    lead: "Send Gift", rest: "Your", way: "Way", action: "Explore More",
    text: "Make someone feel cherished with a little luxury, chosen by you. Discover gifts that turn everyday care into moments of joy, for special occasions or simply because they deserve it.",
  },
  product: { slider: "Offers" },
};

const ar: typeof en = {
  category: { lead: "تسوق", by: "عبر", rest: "الفئة" },
  offers: { lead: "تسوق", by: "عبر", rest: "عروض", action: "اكتشف العروض" },
  best: { lead: "تسوق", by: "عبر", rest: "الأكثر مبيعًا", product: "زيت الدباغة", cta: "تسوق الآن" },
  scent: { lead: "عطرك", rest: "على", way: "طريقتك", action: "اكتشف المزيد" },
  glow: { title: ["أطلقي العنان", "لإشراقتك"], action: "اكتشفي منتجات العناية بالجسم" },
  ritual: {
    lead: "لادينه", rest: "على", way: "طريقتك", action: "اكتشف المزيد",
    text: "اكتشفي العناية اللي تحبّينها، وخلّي لك روتينك الخاصة، من أول لحظات صباحك لين وقت هدوئك آخر اليوم.",
    steps: ["جل الاستحمام", "مقشر الجسم", "لوشن الجسم", "بخاخ الجسم"],
  },
  spend: { lead: "أنفق", more: "أكثر", rest: "احصل على هديتك", order: "الطلبات تزيد عن", action: "تسوق الآن" },
  perks: [
    ["الشحن مجانا", "اطلب بقيمة تزيد عن 300 ريال سعودي"],
    ["هديتك مع بطاقتك", "اطلب بقيمة تزيد عن 300 ريال سعودي"],
    ["ادفع بالتقسيط", "مع تابي وتامارا بدون فوائد"],
    ["دفع آمن", "مادا، أبل باي، البطاقات"],
  ],
  about: {
    lead: "من", us: "نحن", action: "المزيد عنا",
    text: "في لادينه، نؤمن إن الجمال يبدأ من رضاك عن بشرتك وحبّك للحياة اللي تصنعينها لنفسك. نحوّل روتين العناية اليومي بجمالك وجسمك للحظات تحبّين فيها نفسك أكثر، مليانة نعومة وأنوثة وفرحة اكتشاف شيء مميّز.",
  },
  gifts: {
    lead: "أرسل هدية", rest: "", way: "بطريقتك", action: "اكتشف المزيد",
    text: "فرّحي اللي تحبّينهم بلمسة فخامة من اختيارك. اكتشفي هدايا تحوّل العناية اليومية للحظات فرح، لمناسبة خاصة أو بس لأنهم يستاهلون.",
  },
  product: { slider: "العروض" },
};

export const homeCopy = (locale: Locale) => (locale === "ar" ? ar : en);
