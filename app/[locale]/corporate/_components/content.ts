import type { Locale } from "@/components/site";

const en = {
  intro: {
    lead: "Corporate Gifting", rest: "Your", word: "Way", brand: "Ladeena",
    body: [
      "From International Women’s Day and Mother’s Day to Christmas, New Year’s, Ramadan, and Eid, Ladeena turns every occasion into a ritual worth celebrating. Create your own custom Ladeena gift bundle filled with body and skincare favorites, from nourishing creams and oils to signature scents.",
      "Choose your products, personalize your packaging, and let us tie it all together with a bow.",
    ],
  },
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
    type: "Enquiry type", tabs: ["Corporate Gifting", "Partnership"],
    occasion: {
      label: "Occasion", placeholder: "Select your occasion",
      options: ["International Women’s Day", "Mother’s Day", "Christmas", "New Year’s", "Ramadan", "Eid", "Other"],
    },
    partnership: {
      label: "Partnership type", placeholder: "Select your Partnership",
      options: ["Retail", "Hospitality & Spa", "Events", "Collaboration", "Other"],
    },
    budget: "Budget ( SAR )", company: "Company name",
    quantity: { label: "Quantity needed", placeholder: "Add gifts quantity needed here" },
    name: { label: "Full Name", placeholder: "Your Name" },
    phone: { label: "Phone Number" },
    email: { label: "Email Address", placeholder: "name@domain.com" },
    notes: "Additional Notes (Optional)", submit: "Submit",
  },
};

const ar: typeof en = {
  intro: {
    lead: "هدايا الشركات", rest: "على", word: "طريقتك", brand: "لادينه",
    body: [
      "من يوم المرأة العالمي وعيد الأم إلى عيد الميلاد ورأس السنة ورمضان وعيد الفطر، تُحوّل لادينه كل مناسبة إلى احتفالٍ مميز. صممي باقة هدايا لادينه الخاصة بكِ، المليئة بمنتجات العناية بالجسم والبشرة المفضلة لديكِ، من الكريمات والزيوت المغذية إلى العطور المميزة.",
      "اختاري منتجاتكِ، وخصصي تغليفكِ، ودعينا نُضفي لمسةً نهائيةً أنيقةً على كل شيء.",
    ],
  },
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
  features: [["مجموعة متعددة", "خيارات"], ["ميزانية مرنة", "خيارات"], ["هدايا مصممة حسب الطلب"], ["تغليف هدايا مميز"]],
  form: {
    lead: "هيا بنا", word: "نجعلها", rest: "تتحقق",
    text: "أدخل بياناتك وسيتواصل معك فريقنا قريباً.",
    type: "نوع الطلب", tabs: ["هدايا الشركات", "الشراكات"],
    occasion: {
      label: "المناسبة", placeholder: "اختر مناسبتك",
      options: ["يوم المرأة العالمي", "عيد الأم", "عيد الميلاد", "رأس السنة", "رمضان", "العيد", "أخرى"],
    },
    partnership: {
      label: "نوع الشراكة", placeholder: "اختر نوع الشراكة",
      options: ["البيع بالتجزئة", "الفنادق والمنتجعات", "الفعاليات", "التعاون", "أخرى"],
    },
    budget: "الميزانية (بالريال السعودي)", company: "اسم الشركة",
    quantity: { label: "العدد المطلوب", placeholder: "ادخل العدد المطلوب للهداية" },
    name: { label: "الاسم الكامل", placeholder: "اسمك" },
    phone: { label: "رقم التليفون" },
    email: { label: "عنوان البريد الإلكتروني", placeholder: "name@domain.com" },
    notes: "ملاحظات إضافية (اختياري)", submit: "قدم الطلب",
  },
};

export const corporateCopy = (locale: Locale) => (locale === "ar" ? ar : en);
