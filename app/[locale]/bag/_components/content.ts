import type { Locale } from "@/components/site";

const en = {
  items: "Items in your bag", empty: "Your bag is empty", emptyText: "Find a scent, a ritual or a gift to fill it with.",
  shop: "Shop All", remove: "Remove", less: "Decrease quantity", more: "Increase quantity", qty: "Quantity",
  gift: "Packed as a gift", pieces: (n: number) => `${n} ${n === 1 ? "piece" : "pieces"}`, to: (name: string) => `For ${name}`,
  summary: "Order Summary", subtotal: "Subtotal", shipping: "Shipping", free: "Free", later: "Calculated at checkout",
  total: "Total", away: (sar: string) => `Add ${sar} more to get free shipping`, reached: "You’ve got free shipping",
  checkout: "Checkout", soon: "Online checkout isn’t open yet.", whatsapp: "Order on WhatsApp", keep: "Continue shopping",
  wrap: "Gift packing is confirmed with your order.",
};

const ar: typeof en = {
  items: "منتجات حقيبتكِ", empty: "حقيبتكِ فارغة", emptyText: "اختاري عطرًا أو طقسًا أو هدية تملأ حقيبتكِ.",
  shop: "تسوق الكل", remove: "إزالة", less: "تقليل الكمية", more: "زيادة الكمية", qty: "الكمية",
  gift: "مغلّف كهدية", pieces: n => n === 1 ? "قطعة واحدة" : n === 2 ? "قطعتان" : `${n} قطع`, to: name => `إلى ${name}`,
  summary: "ملخص الطلب", subtotal: "المجموع الفرعي", shipping: "الشحن", free: "مجاني", later: "يُحسب عند الدفع",
  total: "الإجمالي", away: sar => `أضيفي ${sar} للحصول على شحن مجاني`, reached: "حصلتِ على شحن مجاني",
  checkout: "إتمام الشراء", soon: "الدفع عبر الموقع غير متاح بعد.", whatsapp: "اطلبي عبر واتساب", keep: "متابعة التسوق",
  wrap: "يتم تأكيد تغليف الهدايا مع طلبكِ.",
};

export const bagCopy = (locale: Locale) => (locale === "ar" ? ar : en);
