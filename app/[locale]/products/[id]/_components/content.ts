import type { Locale } from "@/components/site";

export const productIds = ["body-lotion"] as const;
export const price = 110;

const en = {
  crumbs: "Breadcrumb", home: "Home Page",
  name: "Body Lotion", tagline: "Scent of Luminous Femininity & Velvet Petals",
  rating: "4.9 / 5.0 (184 Verified Reviews)", currency: "SAR",
  gallery: { zoom: "Zoom image", close: "Close", show: (n: number) => `Show image ${n}`, alt: "Body Lotion bottle" },
  scent: { label: "Select Scent", options: ["Vanilla", "Rose", "Musk"] },
  size: { label: "Select Size", options: ["100 ml", "50 ml", "10 ml"], initial: 1 },
  gift: { label: "Pack as a Gift", fee: "ADD $15", yes: "Yes", no: "No" },
  qty: { less: "Decrease quantity", more: "Increase quantity", label: "Quantity" },
  cart: "Add to Cart", buy: "Buy it now",
  delivery: ["Estimated Delivery:", "Jul 30 - Aug 03"],
  shipping: ["Free Shipping & Returns:", "On all orders over $75"],
  secure: "Guarantee safe & secure checkout",
  store: {
    title: "Find in Store", badge: "2 locations", sold: "Sold out online?",
    text: "You can find this product at our partner boutiques:", directions: (name: string) => `Directions to ${name}`,
  },
  info: {
    title: "Product Info",
    tabs: ["Ingredients", "Scent", "Scent Guide", "How-to-use", "Return Policy"],
    text: "Elevate your personal ritual. Layering the rich hydrating Peach & Camellia Body Soufflé beneath the Eau de Parfum locks the amber heart notes onto your skin all day and night. Presented in our keepsake embossed ivory box with silk bow ribbon.",
    pending: "Details for this section are being prepared.", policy: "Read our Shipping & Return policy",
  },
  bundle: {
    lead: "Buy as a", rest: "Set bundle", total: "For 100 SAR", add: "Add to Cart",
    name: "Urea Body Lotion - 125ml", note: "Centifolia Floral Water & Biotin", price: "100 SAR",
    select: "Select item", addItem: "Add item to bundle",
  },
  reviews: {
    lead: "What", word: "Our", rest: "Customer", says: "Says", label: "Customer reviews",
    quote: "\"The texture of the Body Soufflé is unlike anything I've tried. True luxury that melts like silk into the skin.\"",
    author: "Harper’s Bazaar", role: "Beauty Editor Review", stars: "5 out of 5 stars",
  },
  related: { lead: "Shop", by: "By", rest: "Related Products", action: ["Explore All", "Explore Offers"], slider: "Related products" },
};

const ar: typeof en = {
  crumbs: "مسار التنقل", home: "الصفحة الرئيسية",
  name: "لوشن للجسم", tagline: "عطر الأنوثة المتألقة وبتلات مخملية",
  rating: "4.9 / 5.0 (184 تقييمًا موثقًا)", currency: "ريال سعودي",
  gallery: { zoom: "تكبير الصورة", close: "إغلاق", show: n => `عرض الصورة ${n}`, alt: "زجاجة لوشن للجسم" },
  scent: { label: "اختر الرائحة", options: ["فانيليا", "ورد", "مسك"] },
  size: { label: "اختر المقاس", options: ["100 مل", "50 مل", "10 مل"], initial: 1 },
  gift: { label: "تغليف كهدية", fee: "أضف 15 دولارًا", yes: "نعم", no: "لا" },
  qty: { less: "تقليل الكمية", more: "زيادة الكمية", label: "الكمية" },
  cart: "أضف إلى السلة", buy: "اشتر الآن",
  delivery: ["التوصيل المتوقع:", "30 يوليو - 3 أغسطس"],
  shipping: ["شحن وإرجاع مجاني:", "على جميع الطلبات التي تزيد عن 75 دولارًا"],
  secure: "ضمان دفع آمن ومحمي",
  store: {
    title: "متوفر في المتجر", badge: "موقعان", sold: "نفدت الكمية عبر الإنترنت؟",
    text: "يمكنك إيجاد هذا المنتج في متاجر شركائنا:", directions: name => `الاتجاهات إلى ${name}`,
  },
  info: {
    title: "معلومات المنتج",
    tabs: ["مكونات", "رائحة", "دليل العطور", "طريقة الاستخدام", "سياسة العائدات"],
    text: "ارتقي بطقوسكِ الشخصية. ضعي كريم الجسم المرطب الغني بخلاصة الخوخ والكاميليا تحت عطر ماء العطر، ليثبت نفحات العنبر العطرية على بشرتكِ طوال اليوم والليل. مُقدّم في علبتنا التذكارية المصنوعة من العاج المنقوش والمزينة بشريط من الحرير.",
    pending: "تفاصيل هذا القسم قيد الإعداد.", policy: "اقرأ سياسة الشحن والإرجاع",
  },
  bundle: {
    lead: "اشتري", rest: "المجموعة", total: "مقابل 100 SAR", add: "أضف إلى السلة",
    name: "لوشن للجسم باليوريا - 125 مل", note: "ماء زهور سنتيفوليا والبيوتين", price: "100 SAR",
    select: "اختيار المنتج", addItem: "أضف المنتج إلى المجموعة",
  },
  reviews: {
    lead: "ما يقوله", word: "عملاؤنا", rest: "", says: "", label: "آراء العملاء",
    quote: "\"ملمس كريم الجسم سوفليه لا مثيل له، لم أجربه من قبل. إنه فخامة حقيقية تذوب كالحرير على البشرة.\"",
    author: "هاربر بازار", role: "مراجعة محررة التجميل", stars: "5 من 5 نجوم",
  },
  related: { lead: "تسوق", by: "عبر", rest: "منتجات ذات صلة", action: ["استكشف الكل", "استكشف العروض"], slider: "منتجات ذات صلة" },
};

export const productCopy = (locale: Locale) => (locale === "ar" ? ar : en);
