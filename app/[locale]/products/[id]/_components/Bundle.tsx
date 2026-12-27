"use client";

import Image from "next/image";
import Link from "next/link";
import { useId, useState } from "react";
import serum from "@/public/home/product-serum.png";
import { addToBag, maxQty } from "@/components/bag";
import { site, type Localized } from "@/components/site";
import { productCopy } from "@/components/sections/product/content";
import { Mixed } from "@/components/sections/product/Mixed";
import styles from "./Bundle.module.css";

const items = [0, 1, 2, 3, 4];

function AddIcon() {
  return (
    <picture>
      <source media="(max-width: 767px)" srcSet="/product/bundle-add-mobile.svg" />
      <Image src="/product/bundle-add.svg" width={28} height={28} alt="" />
    </picture>
  );
}

export function Bundle({ locale }: Localized) {
  const { bundle: copy, qty } = productCopy(locale);
  const { href } = site(locale);
  const id = useId();
  const [picked, setPicked] = useState<number[]>([]);
  const [counts, setCounts] = useState<Record<number, number>>({});
  const pieces = picked.reduce((sum, item) => sum + (counts[item] || 1), 0);

  function toggle(item: number) {
    setPicked(list => list.includes(item) ? list.filter(i => i !== item) : [...list, item]);
    setCounts(all => ({ ...all, [item]: 0 }));
  }
  function count(item: number, value: number) {
    setPicked(list => value ? [...new Set([...list, item])] : list.filter(i => i !== item));
    setCounts(all => ({ ...all, [item]: value }));
  }
  return (
    <section className={styles.section} aria-labelledby={`${id}-title`}>
      <div className={styles.head}>
        <h2 id={`${id}-title`}><strong>{copy.lead}</strong><span>{copy.rest}</span></h2>
        <p><Mixed text={copy.total} /></p>
      </div>
      <ul className={styles.panel}>
        {items.map(item => (
          <li key={item} className={styles.card} data-picked={picked.includes(item)}>
            <div className={styles.media}>
              <span className={styles.art}><Image src={serum} alt="" fill sizes="(max-width: 767px) 120px, 213px" /></span>
              <button type="button" className={styles.check} role="checkbox" aria-checked={picked.includes(item)}
                aria-label={`${copy.select}: ${copy.name}`} onClick={() => toggle(item)}>
                <Image src="/product/bundle-check.svg" width={23} height={23} alt="" />
              </button>
            </div>
            <div className={styles.info}>
              <h3>{copy.name}</h3>
              <p className={styles.note}>{copy.note}</p>
              <div className={styles.foot}>
                <span><Mixed text={copy.price} /></span>
                {counts[item] ?
                  <div className={styles.qty} role="group" aria-label={`${qty.label}: ${copy.name}`}>
                    <button type="button" aria-label={qty.less} onClick={() => count(item, counts[item] - 1)}>
                      <Image src="/product/qty-minus.svg" width={7} height={1} alt="" />
                    </button>
                    <output aria-live="polite">{counts[item]}</output>
                    <button type="button" autoFocus aria-label={qty.more} disabled={counts[item] >= maxQty} onClick={() => count(item, counts[item] + 1)}>
                      <AddIcon />
                    </button>
                  </div> :
                  <button type="button" aria-label={`${copy.addItem}: ${copy.name}`} onClick={() => count(item, 1)}>
                    <AddIcon />
                  </button>}
              </div>
            </div>
          </li>
        ))}
      </ul>
      <Link href={href("bag")} className={styles.add}
        onClick={() => addToBag({ kind: "bundle", pieces: pieces || items.length, qty: 1 })}>{copy.add}</Link>
    </section>
  );
}
