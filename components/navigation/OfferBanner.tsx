import type { Locale } from "@/components/site";
import styles from "./OfferBanner.module.css";

export function OfferBanner({ locale }: { locale: Locale }) {
  const message = locale === "en"
    ? "Get free shipping when you buy over 1299"
    : "احصل على شحن مجاني عند الشراء بقيمة تزيد عن 1299";
  return (
    <aside className={styles.banner}>
      <span className="sr-only">{message}</span>
      <div aria-hidden className={styles.track}>
        {Array.from({length: 16}, (_, i) => <span key={i}>{message}</span>)}
      </div>
    </aside>
  );
}
