import type { Locale } from "@/components/site";

const en = {
  name: "Urea Body Lotion", note: "Centifolia Floral Water", size: "Size", oneSize: "one size only",
  volume: "125ML", sizes: ["125 ml", "250 ml"], sale: "50% OFF", best: "Best Seller", add: "Add to Cart",
  price: "100 SAR", wish: "Add to wishlist",
};

const ar: typeof en = {
  name: "لوشن للجسم باليوريا", note: "ماء زهور سنتيفوليا", size: "الحجم", oneSize: "حجم واحد فقط",
  volume: "125 مل", sizes: ["125 مل", "250 مل"], sale: "خصم 50%", best: "الأكثر مبيعًا", add: "أضف إلى السلة",
  price: "100 SAR", wish: "أضف إلى المفضلة",
};

export const productCopy = (locale: Locale) => (locale === "ar" ? ar : en);
