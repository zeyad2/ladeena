"use client";

import Image from "next/image";
import Link from "next/link";
import { useId, useState } from "react";
import { site, type Localized } from "@/components/site";
import { price, productCopy } from "./content";
import { Mixed } from "./Mixed";
import styles from "./PurchasePanel.module.css";

type Choice = { id: string; yes: string; no: string; value: boolean; onChange: (value: boolean) => void };

function YesNo({ id, yes, no, value, onChange }: Choice) {
  return (
    <div className={styles.gift} role="radiogroup" aria-labelledby={id}>
      {[yes, no].map((option, i) => (
        <label key={option} data-active={value === (i === 0)}>
          <input type="radio" name={id} className="sr-only" checked={value === (i === 0)} onChange={() => onChange(i === 0)} />
          <span>{option}</span>
        </label>
      ))}
    </div>
  );
}

function ProductOptions({ locale }: Localized) {
  const copy = productCopy(locale);
  const id = useId();
  const [size, setSize] = useState(copy.size.initial);
  const [gift, setGift] = useState(false);
  return (
    <>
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
        <YesNo id={`${id}-gift`} yes={copy.gift.yes} no={copy.gift.no} value={gift} onChange={setGift} />
      </div>
    </>
  );
}

function GiftOptions({ locale }: Localized) {
  const copy = productCopy(locale).giftCard;
  const id = useId();
  const [send, setSend] = useState(true);
  const [open, setOpen] = useState(false);
  return (
    <div className={`${styles.group} ${styles.giftGroup}`}>
      <p id={`${id}-send`} className={styles.label}>{copy.send.label}</p>
      <YesNo id={`${id}-send`} yes={copy.send.yes} no={copy.send.no} value={send} onChange={setSend} />
      {send &&
        <div className={styles.receiver} data-open={open}>
          <button type="button" aria-expanded={open} aria-controls={`${id}-receiver`} onClick={() => setOpen(value => !value)}>
            <span>{copy.receiver.title} <span className={styles.required} aria-hidden>*</span></span>
            <Image src="/product/receiver-chevron.svg" width={12} height={7.4} alt="" />
          </button>
          <div id={`${id}-receiver`} className={styles.fields} hidden={!open}>
            <label>
              <span>{copy.receiver.name} <span className={styles.required} aria-hidden>*</span></span>
              <input name="receiver-name" autoComplete="off" aria-required placeholder={copy.receiver.namePlaceholder} />
            </label>
            <label>
              <span>{copy.receiver.email} <span className={styles.required} aria-hidden>*</span></span>
              <input name="receiver-email" type="email" dir="ltr" autoComplete="off" aria-required placeholder={copy.receiver.emailPlaceholder} />
            </label>
            <label>
              <span>{copy.receiver.message}</span>
              <textarea name="receiver-message" rows={3} placeholder={copy.receiver.messagePlaceholder} />
            </label>
          </div>
        </div>}
    </div>
  );
}

export function PurchasePanel({ locale, gift }: Localized & { gift?: number }) {
  const copy = productCopy(locale);
  const { href } = site(locale);
  const [qty, setQty] = useState(1);
  const total = ((gift ?? price) * qty).toFixed(2);
  return (
    <form className={styles.form} onSubmit={event => event.preventDefault()}>
      {gift === undefined ? <ProductOptions locale={locale} /> : <GiftOptions locale={locale} />}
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
            {locale === "ar" && <Image src="/product/bag.svg" width={13.5} height={15.75} alt="" />}
            <span><Mixed text={`${copy.cart} • ${total} SAR`} /></span>
          </Link>
        </div>
        <Link href={href("bag")} className={styles.now}>{copy.buy}</Link>
      </div>
    </form>
  );
}
