import type { Locale } from "@/components/site";

const en = {
  category: { lead: "Shop", by: "By", rest: "Category" },
  offers: { lead: "Shop", by: "By", rest: "Offers", action: "Explore Offers" },
  best: { lead: "Shop", by: "Best", rest: "Seller", product: "Tanning Oil", cta: "Shop Now" },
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
  creators: {
    lead: "Create", rest: "With", brand: "Ladeena", action: "Create with us", photos: "Ladeena creators",
    text: "Join Ladeena as an influencer or creator and share the care rituals you love with your community.",
    alts: ["Creator on the beach holding a pink Ladeena pouch", "Creator in a polka dot dress under a sunshade", "Creator by the shore in a pink Ladeena cap"],
  },
  gifts: {
    lead: "Send Gift", rest: "Your", way: "Way", action: "Explore More",
    text: "Make someone feel cherished with a little luxury, chosen by you. Discover gifts that turn everyday care into moments of joy, for special occasions or simply because they deserve it.",
  },
};

const ar: typeof en = {
  category: { lead: "تسوّقي", by: "حسب", rest: "الفئة" },
  offers: { lead: "تسوّقي", by: "حسب", rest: "العروض", action: "اكتشفي العروض" },
  best: { lead: "تسوّقي", by: "الأكثر", rest: "مبيعًا", product: "زيت التسمير", cta: "تسوّقي الآن" },
  glow: { title: ["أطلقي العنان", "لإشراقتك"], action: "اكتشفي منتجات العناية بالجسم" },
  ritual: {
    lead: "لادينه", rest: "على", way: "طريقتك", action: "اكتشفي المزيد",
    text: "اكتشفي العناية اللي تحبّينها، وخلّي لك روتينك الخاص، من أول لحظات صباحك لين وقت هدوئك آخر اليوم.",
    steps: ["جل الاستحمام", "مقشر الجسم", "لوشن الجسم", "بخاخ الجسم"],
  },
  spend: { lead: "أنفقي", more: "أكثر", rest: "واحصلي على هديتك", order: "للطلبات فوق", action: "تسوّقي الآن" },
  perks: [
    ["شحن مجاني", "للطلبات التي تزيد\nعلى 300 ريال سعودي"],
    ["هديتك مع بطاقتك", "للطلبات التي تزيد\nعلى 300 ريال سعودي"],
    ["ادفعي بالتقسيط", "مع تابي وتامارا بدون فوائد"],
    ["دفع آمن", "مدى، أبل باي، البطاقات"],
  ],
  about: {
    lead: "من", us: "نحن", action: "المزيد عنا",
    text: "في لادينه، نؤمن إن الجمال يبدأ من رضاك عن بشرتك وحبّك للحياة اللي تصنعينها لنفسك. نحوّل روتين العناية اليومي بجمالك وجسمك للحظات تحبّين فيها نفسك أكثر، مليانة نعومة وأنوثة وفرحة اكتشاف شيء مميّز.",
  },
  creators: {
    lead: "ابتكري", rest: "مع", brand: "لادينه", action: "ابتكري معنا", photos: "صنّاع محتوى لادينه",
    text: "انضمّي إلى لادينه كمؤثّرة أو صانعة محتوى، وشاركي متابعيكِ طقوس العناية اللي تحبّينها.",
    alts: ["صانعة محتوى على الشاطئ مع حقيبة لادينه الوردية", "صانعة محتوى بفستان منقّط تحت مظلة", "صانعة محتوى على الشاطئ بقبعة لادينه الوردية"],
  },
  gifts: {
    lead: "أرسلي", rest: "هدية", way: "بطريقتك", action: "اكتشفي المزيد",
    text: "فرّحي اللي تحبّينهم بلمسة فخامة من اختيارك. اكتشفي هدايا تحوّل العناية اليومية للحظات فرح، لمناسبة خاصة أو بس لأنهم يستاهلون.",
  },
};

export const homeCopy = (locale: Locale) => (locale === "ar" ? ar : en);
