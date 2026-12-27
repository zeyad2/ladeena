import Image from "next/image";
import { mapUrl, stores, type Localized } from "@/components/site";
import { Payments } from "@/components/ui/Payments";
import { productCopy } from "./content";
import styles from "./Reassurance.module.css";

export function Reassurance({ locale, store = true }: Localized & { store?: boolean }) {
  const copy = productCopy(locale);
  const ar = locale === "ar";
  return (
    <>
      <div className={styles.trust}>
        <ul>
          <li className={styles.delivery}>
            <Image src="/product/delivery.svg" width={20} height={20} alt="" />
            <p><strong>{copy.delivery[0]}</strong> {copy.delivery[1]}</p>
          </li>
          <li>
            <Image src="/product/returns.svg" width={20} height={16} alt="" />
            <p><strong>{copy.shipping[0]}</strong> {copy.shipping[1]}</p>
          </li>
        </ul>
        <div className={styles.payments}>
          <Payments locale={locale} className={styles.logos} />
          <p>{copy.secure}</p>
        </div>
      </div>
      {store && <section className={styles.store} aria-labelledby="store-title">
        <header>
          <div className={styles.heading}>
            <span className={styles.pin}><Image src="/product/store-pin.svg" width={14} height={17} alt="" /></span>
            <h2 id="store-title">{copy.store.title}</h2>
            <span className={styles.badge}>{copy.store.badge}</span>
          </div>
          <p><strong>{copy.store.sold}</strong><br />{copy.store.text}</p>
        </header>
        <ul>
          {stores.slice(0, 2).map(place => {
            const name = place[ar ? 1 : 0];
            return (
              <li key={place[0]}>
                <div><strong>{name}</strong><span>{place[ar ? 3 : 2]}</span></div>
                <a href={mapUrl(place[0])} target="_blank" rel="noreferrer" aria-label={copy.store.directions(name)}>
                  <picture>
                    <source media="(max-width: 767px)" srcSet="/product/store-go-mobile.svg" />
                    <Image src="/product/store-go.svg" width={24} height={24} alt="" />
                  </picture>
                </a>
              </li>
            );
          })}
        </ul>
      </section>}
    </>
  );
}
