"use client";

import Image from "next/image";
import { useState } from "react";
import map from "@/public/help/map.jpg";
import { mapUrl, stores, type Localized } from "@/components/site";
import styles from "./StoreCard.module.css";

const text = {
  en: {
    title: "Store Location", branches: `${stores.length} branches Riyadh, Saudi Arabia`, find: "Find location",
    directions: "Get directions", days: "Tuesday – Saturday", hours: "10:00 AM – 7:30 PM",
  },
  ar: {
    title: "موقع المتجر", branches: "خمسة فروع في الرياض، المملكة العربية السعودية", find: "ابحث عن الموقع",
    directions: "الاتجاهات", days: "من الثلاثاء إلى السبت", hours: "من الساعة 10:00 صباحاً إلى الساعة 7:30 مساءً",
  },
};

export function StoreCard({ locale, small = false }: Localized & { small?: boolean }) {
  const copy = text[locale];
  const i = locale === "ar" ? 1 : 0;
  const [chosen, setChosen] = useState("");
  const store = stores.find(([name]) => name === chosen);
  return (
    <div className={styles.card} data-small={small}>
      <div className={styles.head}>
        <h2>{copy.title}</h2>
        <p>{copy.branches}</p>
      </div>
      <select className={styles.select} aria-label={copy.find} value={chosen} onChange={event => setChosen(event.target.value)}>
        <option value="">{copy.find}</option>
        {stores.map(place => <option key={place[0]} value={place[0]}>{place[i]}</option>)}
      </select>
      <div role="status" className={store ? styles.store : "sr-only"}>
        {store && <>
          <p><strong>{store[i]}</strong>{store[i + 2]}</p>
          <a href={mapUrl(store[0])} target="_blank" rel="noreferrer">{copy.directions}</a>
        </>}
      </div>
      <div className={styles.map} aria-hidden>
        <Image src={map} alt="" fill sizes="(max-width: 767px) 670px, 1120px" />
        {[0, 1, 2, 3].map(pin => <Image key={pin} src="/help/map-pin.svg" width={24} height={24} alt="" className={styles.pin} />)}
      </div>
      <div className={styles.hours}><span>{copy.days}</span><span>{copy.hours}</span></div>
    </div>
  );
}
