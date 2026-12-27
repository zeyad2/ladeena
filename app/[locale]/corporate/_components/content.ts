import type { Locale } from "@/components/site";

const en = {
  intro: {
    lead: "Corporate Gifting", rest: "Your", word: "Way", brand: "Ladeena",
    body: [
      "From International Women’s Day and Mother’s Day to Christmas, New Year’s, Ramadan, and Eid, Ladeena turns every occasion into a ritual worth celebrating. Create your own custom Ladeena gift bundle filled with body and skincare favorites, from nourishing creams and oils to signature scents.",
      "Choose your products, personalize your packaging, and let us tie it all together with a bow.",
    ],
  },
  form: {
    type: "Enquiry type", tabs: ["Corporate Gifting", "Partnership"],
    occasion: {
      label: "Occasion", placeholder: "Select your occasion",
      options: ["International Women’s Day", "Mother’s Day", "Christmas", "New Year’s", "Ramadan", "Eid", "Other"],
    },
    partnership: {
      label: "Partnership type", placeholder: "Select your Partnership",
      options: ["Retail", "Hospitality & Spa", "Events", "Collaboration", "Other"],
    },
    company: "Company name",
    quantity: { label: "Quantity needed", placeholder: "Add gifts quantity needed here" },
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
  form: {
    type: "نوع الطلب", tabs: ["هدايا الشركات", "الشراكات"],
    occasion: {
      label: "المناسبة", placeholder: "اختاري مناسبتكِ",
      options: ["يوم المرأة العالمي", "عيد الأم", "عيد الميلاد", "رأس السنة", "رمضان", "العيد", "أخرى"],
    },
    partnership: {
      label: "نوع الشراكة", placeholder: "اختاري نوع الشراكة",
      options: ["البيع بالتجزئة", "الفنادق والمنتجعات", "الفعاليات", "التعاون", "أخرى"],
    },
    company: "اسم الشركة",
    quantity: { label: "العدد المطلوب", placeholder: "أدخلي عدد الهدايا المطلوب" },
  },
};

export const corporateCopy = (locale: Locale) => (locale === "ar" ? ar : en);
