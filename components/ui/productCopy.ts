import type { Locale } from "@/components/site";

const en = {
  giftCard: "Gift Card",
  name: "Urea Body Lotion", note: "Centifolia Floral Water", size: "Size", oneSize: "one size only",
  volume: "125ML", sizes: ["125 ml", "250 ml"], sale: "50% OFF", best: "Best Seller", add: "Add to Cart",
  price: "100 SAR", wish: "Add to wishlist", qty: "Quantity", less: "Decrease quantity", more: "Increase quantity",
};

const ar: typeof en = {
  giftCard: "بطاقة هدايا",
  name: "لوشن للجسم باليوريا", note: "ماء زهور سنتيفوليا", size: "الحجم", oneSize: "حجم واحد",
  volume: "125 مل", sizes: ["125 مل", "250 مل"], sale: "خصم 50%", best: "الأكثر مبيعًا", add: "أضيفي إلى السلة",
  price: "100 SAR", wish: "أضيفي إلى المفضلة", qty: "الكمية", less: "تقليل الكمية", more: "زيادة الكمية",
};

export const productCopy = (locale: Locale) => (locale === "ar" ? ar : en);
