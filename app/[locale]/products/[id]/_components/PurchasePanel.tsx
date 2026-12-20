"use client";

import Image from "next/image";
import Link from "next/link";
import { useId, useState } from "react";
import { site, type Localized } from "@/components/site";
import { price, productCopy } from "./content";
import { Mixed } from "./Mixed";
import styles from "./PurchasePanel.module.css";

export function PurchasePanel({ locale }: Localized) {
  const copy = productCopy(locale);
  const { href } = site(locale);
  const id = useId();
  const [size, setSize] = useState(copy.size.initial);
  const [gift, setGift] = useState(false);
  const [qty, setQty] = useState(1);
  const total = (price * qty).toFixed(2);
  return (
    <form className={styles.form} onSubmit={event => event.preventDefault()}>
      <label className={styles.select}>
        <span>{copy.scent.label}</span>
        <select defaultValue={copy.scent.options[0]}>
          {copy.scent.options.map(option => <option key={option}>{option}</option>)}
        </select>
      </label>

      <div className={styles.group}>
        <p id={`${id}-size`} className={`${styles.label} ${styles.sizeLabel}`}>{copy.size.label}</p>
        <div className={styles.sizes} role="radiogroup" aria-labelledby={`${id}-size`}>
          {copy.size.options.map((option, i) => (
            <label key={option} className={styles.size}>
              <input type="radio" name={`${id}-size`} className="sr-only" checked={size === i} onChange={() => setSize(i)} />
              <span>{option}</span>
            </label>
          ))}
        </div>
      </div>

      <div className={`${styles.group} ${styles.giftGroup}`}>
        <div className={styles.row}>
          <p id={`${id}-gift`} className={styles.label}>{copy.gift.label} <span className={styles.required} aria-hidden>*</span></p>
          <p className={styles.fee}>{copy.gift.fee}</p>
        </div>
        <div className={styles.gift} role="radiogroup" aria-labelledby={`${id}-gift`}>
          {[copy.gift.yes, copy.gift.no].map((option, i) => (
            <label key={option} data-active={gift === (i === 0)}>
              <input type="radio" name={`${id}-gift`} className="sr-only" checked={gift === (i === 0)} onChange={() => setGift(i === 0)} />
              <span>{option}</span>
            </label>
          ))}
        </div>
      </div>

      <div className={styles.actions}>
        <div className={styles.buy}>
          <div className={styles.qty} role="group" aria-label={copy.qty.label}>
            <button type="button" aria-label={copy.qty.less} disabled={qty <= 1} onClick={() => setQty(value => Math.max(1, value - 1))}>
              <Image src="/product/qty-minus.svg" width={9.33333} height={1.33333} alt="" />
            </button>
            <output aria-live="polite">{qty}</output>
            <button type="button" aria-label={copy.qty.more} disabled={qty >= 10} onClick={() => setQty(value => Math.min(10, value + 1))}>
              <Image src="/product/qty-plus.svg" width={9.33333} height={9.33333} alt="" />
            </button>
          </div>
          <Link href={href("bag")} className={styles.cart}>
            <Image src="/product/bag.svg" width={13.5} height={15.75} alt="" />
            <span><Mixed text={`${copy.cart} • ${total} SAR`} /></span>
          </Link>
        </div>
        <Link href={href("bag")} className={styles.now}>{copy.buy}</Link>
      </div>
    </form>
  );
}
