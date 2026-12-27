export type Locale = "en" | "ar";
export type Localized = { locale: Locale };

// Shoppers often omit Arabic vowel marks, shadda and hamza when typing.
export function searchText(value: string) {
  return value.trim().toLowerCase().replace(/[\u0640\u064b-\u065f\u0670]/g, "").replace(/[أإآٱ]/g, "ا");
}

export const labels = {
  offers: ["Offers", "عروض"],
  "best-seller": ["Best Seller", "الأكثر مبيعًا"],
  shop: ["Shop All", "تسوّقي الكل"],
  "body-care": ["Body Care", "العناية بالجسم"],
  perfumes: ["Perfumes & Mists", "العطور والبخاخات"],
  sets: ["Sets", "مجموعات"],
  scents: ["Shop by Scent", "تسوّقي حسب الرائحة"],
  floral: ["Floral & Fruity", "زهري وفاكهي"],
  classic: ["Classic Floral", "زهري كلاسيكي"],
  powdery: ["Powdery & Clean", "بودري ونقي"],
  sweet: ["Sweet & Warm", "حلو ودافئ"],
  oriental: ["Oriental & Oud", "شرقي وعود"],
  fresh: ["Fresh & Summery", "منعش وصيفي"],
  gifts: ["Gifts", "هدايا"],
  "gift-sets": ["Gift Sets", "مجموعات الهدايا"],
  "gift-cards": ["Gift Cards", "بطاقات الهدايا"],
  corporate: ["Corporate Gifts", "هدايا الشركات"],
  "your-way": ["Ladeena Your Way", "لادينه على طريقتك"],
  starter: ["Starter", "للمبتدئات"],
  mum: ["Busy mum", "للأم المشغولة"],
  bride: ["Bride", "للعروس"],
  sensitive: ["Sensitive skin", "للبشرة الحساسة"],
  eid: ["Eid Gathering", "تجمعات العيد"],
  partnership: ["Partnership", "شراكات"],
  create: ["Create with Ladeena", "ابتكري مع لادينه"],
  blogs: ["Blogs", "المدونة"],
  story: ["Our Story", "قصتنا"],
  shipping: ["Shipping & Return Policy", "سياسة الشحن والإرجاع"],
  privacy: ["Privacy Policy", "سياسة الخصوصية"],
  faqs: ["FAQs", "الأسئلة الشائعة"],
  contact: ["Contact us", "اتصل بنا"],
  "store-location": ["Store location", "موقع المتجر"],
  "scent-quiz": ["Scent Quiz", "اكتشفي عطرك"],
  "sign-in": ["Sign in", "تسجيل الدخول"],
  register: ["New Account", "حساب جديد"],
  bag: ["Shopping bag", "حقيبة التسوق"],
} as const;

export type Destination = keyof typeof labels;
export const menus = {
  shop: ["shop", "body-care", "perfumes", "sets"],
  scents: ["floral", "classic", "powdery", "sweet", "oriental", "fresh"],
  gifts: ["gift-sets", "gift-cards", "corporate"],
  "your-way": ["starter", "mum", "bride", "sensitive", "eid"],
} as const satisfies Record<string, readonly Destination[]>;

export type Menu = keyof typeof menus;
export const menuOrder: Menu[] = ["shop", "scents", "gifts", "your-way"];
export const drawerOrder: Menu[] = ["shop", "gifts", "scents", "your-way"];
export const featured = ["offers", "best-seller"] as const;

export const help = ["shipping", "privacy", "faqs", "contact", "store-location"] as const satisfies readonly Destination[];

export const stores = [
  ["Riyadh Park", "الرياض بارك", "Al Aqiq, Riyadh", "العقيق، الرياض"],
  ["Panorama Mall", "بانوراما مول", "Al Takhassousi, Riyadh", "التخصصي، الرياض"],
  ["Granada Mall", "مركز غرناطة التجاري", "Gate 1, Ghernata, Riyadh", "بوابة ١، غرناطة، الرياض"],
  ["Gallery Mall", "جاليري مول", "Gallery Mall, Riyadh", "جاليري مول، الرياض"],
  ["Boulevard World", "بوليفارد وورلد", "Boulevard World, Riyadh", "بوليفارد وورلد، الرياض"],
];

export const mapUrl = (name: string) =>
  "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(name + ", Riyadh, Saudi Arabia");

export const contact = { email: "mailto:Hello@ladeena.com", whatsapp: "https://wa.me/966538067776" };

export function site(locale: Locale) {
  const ar = locale === "ar";
  return {
    ar,
    home: ar ? "/ar" : "/",
    label: (id: Destination) => labels[id][ar ? 1 : 0],
    href: (id: Destination) => `/${locale}/${id}`,
  };
}
