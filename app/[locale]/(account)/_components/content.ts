import type { Locale } from "@/components/site";

export type AccountKind = "sign-in" | "register";

const en = {
  "sign-in": {
    title: ["Welcome", "Back"], text: "Sign in to pick up your rituals where you left them.",
    submit: "Sign in", ask: "New to Ladeena?", other: "Create an account",
  },
  register: {
    title: ["Create Your", "Account"], text: "Save your favourites and make every order quicker.",
    submit: "Create account", ask: "Already have an account?", other: "Sign in",
  },
  name: "Full Name", nameHint: "Your name", phone: "Mobile Number", email: "Email Address",
  password: "Password", rule: "At least 8 characters", show: "Show password", hide: "Hide password",
  help: "Need help signing in?", closed: "Accounts aren’t open yet, so nothing was sent or saved.",
};

const ar: typeof en = {
  "sign-in": {
    title: ["أهلًا", "بعودتكِ"], text: "سجّلي دخولكِ وتابعي طقوسكِ من حيث توقفتِ.",
    submit: "تسجيل الدخول", ask: "جديدة في لادينه؟", other: "أنشئي حسابًا",
  },
  register: {
    title: ["أنشئي", "حسابكِ"], text: "احفظي منتجاتكِ المفضلة وأتمّي طلباتكِ بسرعة أكبر.",
    submit: "إنشاء حساب", ask: "لديكِ حساب بالفعل؟", other: "تسجيل الدخول",
  },
  name: "الاسم الكامل", nameHint: "اسمكِ", phone: "رقم الهاتف المحمول", email: "عنوان البريد الإلكتروني",
  password: "كلمة المرور", rule: "8 أحرف على الأقل", show: "إظهار كلمة المرور", hide: "إخفاء كلمة المرور",
  help: "تحتاجين مساعدة في تسجيل الدخول؟", closed: "الحسابات غير متاحة بعد، ولم يتم إرسال أي بيانات أو حفظها.",
};

export const accountCopy = (locale: Locale) => (locale === "ar" ? ar : en);
