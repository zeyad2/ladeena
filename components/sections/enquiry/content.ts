import type { Locale } from "@/components/site";

const en = {
  moments: {
    label: "Corporate gifting moments",
    alts: [
      "Ladeena gift sets in pink boxes",
      "Two friends carrying Ladeena bags through the snow",
      "Friends celebrating with Ladeena gift bags",
      "Clear pouches filled with Ladeena body care",
      "Stacked Ladeena gift bags",
    ],
  },
  features: [["Multiple Set", "Options"], ["Flexible Budget", "Options"], ["Custom Gift", "Boxes"], ["Custom Branded", "Packaging"]],
  form: {
    lead: "Let’s", word: "Make", rest: "it happen",
    text: "Fill in your details and our team will get back to you shortly.",
    budget: "Budget ( SAR )",
    name: { label: "Full Name", placeholder: "Your Name" },
    phone: { label: "Phone Number" },
    email: { label: "Email Address", placeholder: "name@domain.com" },
    notes: "Additional Notes (Optional)", submit: "Submit",
  },
};

const ar: typeof en = {
  moments: {
    label: "لحظات هدايا الشركات",
    alts: [
      "مجموعات هدايا لادينه في علب وردية",
      "صديقتان تحملان أكياس لادينه في الثلج",
      "صديقتان تحتفلان بأكياس هدايا لادينه",
      "حقائب شفافة مليئة بمنتجات لادينه للعناية بالجسم",
      "أكياس هدايا لادينه",
    ],
  },
  features: [["خيارات متعدّدة", "للمجموعات"], ["خيارات مرنة", "للميزانية"], ["هدايا مصممة حسب الطلب"], ["تغليف هدايا مميز"]],
  form: {
    lead: "لنحقّق", word: "فكرتكِ", rest: "معًا",
    text: "أدخلي بياناتكِ وسيتواصل معك فريقنا قريباً.",
    budget: "الميزانية (بالريال السعودي)",
    name: { label: "الاسم الكامل", placeholder: "اسمك" },
    phone: { label: "رقم الجوال" },
    email: { label: "عنوان البريد الإلكتروني", placeholder: "name@domain.com" },
    notes: "ملاحظات إضافية (اختياري)", submit: "إرسال الطلب",
  },
};

export const enquiryCopy = (locale: Locale) => (locale === "ar" ? ar : en);
