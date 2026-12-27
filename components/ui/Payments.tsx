import Image from "next/image";
import type { Localized } from "@/components/site";
import styles from "./Payments.module.css";

export function Payments({ locale, className = "" }: Localized & { className?: string }) {
  return <ul className={`${styles.list} ${className}`} aria-label={locale === "ar" ? "طرق الدفع" : "Payment methods"}>
    {["Tamara", "Tabby", "Mada", "Apple Pay", "Visa", "Mastercard"].map(name => {
      const key = name.toLowerCase().replace(" ", "-");
      return (
        <li key={name} className={styles[key]}>
          {key === "tabby" ?
            <picture>
              <source media="(max-width: 767px)" srcSet="/tabby-mobile.svg" />
              <Image src="/tabby.svg" width={63} height={26} alt={name} />
            </picture> :
            <Image src={`/${key}.png`} alt={name} width={180} height={100} />}
        </li>
      );
    })}
  </ul>;
}
