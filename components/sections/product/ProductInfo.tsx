"use client";

import Link from "next/link";
import { useId, useState, type KeyboardEvent } from "react";
import { site, type Localized } from "@/components/site";
import { productCopy } from "./content";
import styles from "./ProductInfo.module.css";

export function ProductInfo({ locale, about }: Localized & { about?: boolean }) {
  const all = productCopy(locale);
  const copy = about ? { ...all.info, text: all.giftCard.description, tabs: [all.giftCard.about] } : all.info;
  const { href } = site(locale);
  const id = useId();
  const [active, setActive] = useState(0);

  function move(event: KeyboardEvent<HTMLButtonElement>) {
    const dir = getComputedStyle(event.currentTarget).direction === "rtl" ? -1 : 1;
    const step = event.key === "ArrowRight" ? dir : event.key === "ArrowLeft" ? -dir : 0;
    const next = event.key === "Home" ? 0 : event.key === "End" ? copy.tabs.length - 1 : active + step;
    if (!step && event.key !== "Home" && event.key !== "End") return;
    event.preventDefault();
    const index = (next + copy.tabs.length) % copy.tabs.length;
    setActive(index);
    document.getElementById(`${id}-tab-${index}`)?.focus();
  }

  return (
    <section className={styles.section} aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`}>{copy.title}</h2>
      <div className={styles.tabs} role="tablist" aria-label={copy.title}>
        {copy.tabs.map((tab, i) => (
          <button key={tab} id={`${id}-tab-${i}`} type="button" role="tab" aria-selected={active === i}
            aria-controls={`${id}-panel`} tabIndex={active === i ? 0 : -1}
            onClick={() => setActive(i)} onKeyDown={move}>{tab}</button>
        ))}
      </div>
      <div id={`${id}-panel`} role="tabpanel" aria-labelledby={`${id}-tab-${active}`} className={styles.panel}>
        {active === 0 ? <p>{copy.text}</p> :
          active === 4 ? <p><Link href={href("shipping")} className="underline">{copy.policy}</Link></p> :
          <p>{copy.pending}</p>}
      </div>
    </section>
  );
}
