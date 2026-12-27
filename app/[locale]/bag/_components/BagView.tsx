"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import serum from "@/public/home/product-serum.png";
import { freeShipping, lineId, maxQty, removeLine, setQty, unitPrice, useBag, type BagItem } from "@/components/bag";
import { productCopy } from "@/components/sections/product/content";
import { Mixed } from "@/components/sections/product/Mixed";
import { giftCards } from "@/components/sections/shopContent";
import { contact, site, type Locale, type Localized } from "@/components/site";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { productCopy as cardCopy } from "@/components/ui/productCopy";
import { bagCopy } from "./content";
import styles from "./BagView.module.css";

const money = (value: number) => `${value.toFixed(2)} SAR`;

function describe(item: BagItem, locale: Locale) {
  const copy = productCopy(locale), card = cardCopy(locale), bag = bagCopy(locale);
  const page = `/${locale}/products/body-lotion`;
  switch (item.kind) {
    case "card":
      return {
        name: copy.giftCard.name, href: `/${locale}/gift-cards/${item.value}`, details: item.to ? [bag.to(item.to)] : [],
        image: giftCards.find(([value]) => value === item.value)?.[1],
      };
    case "bundle": return { name: copy.bundle.rest, href: page, details: [bag.pieces(item.pieces)] };
    case "lotion":
      return { name: copy.name, href: page, details: [copy.scent.options[item.scent], copy.size.options[item.size], ...(item.gift ? [bag.gift] : [])] };
    default: return { name: card.name, href: page, details: [item.size === undefined ? card.volume : card.sizes[item.size]] };
  }
}

function Line({ locale, item, remove }: Localized & { item: BagItem; remove: () => void }) {
  const copy = bagCopy(locale);
  const { name, href, details, image } = describe(item, locale);
  return (
    <li className={styles.line}>
      <Link href={href} className={styles.media} tabIndex={-1} aria-hidden>
        {image ?
          <Image src={image} alt="" fill className="object-contain" sizes="160px" /> :
          <span className={styles.art}><Image src={serum} alt="" fill sizes="220px" /></span>}
      </Link>
      <div className={styles.info}>
        <h2><Link href={href}>{name}</Link></h2>
        {details.length > 0 && <p className={styles.details}>{details.join(locale === "ar" ? "، " : ", ")}</p>}
        <div className={styles.controls}>
          <div className={styles.qty} role="group" aria-label={`${copy.qty}: ${name}`}>
            <button type="button" aria-label={copy.less} disabled={item.qty <= 1} onClick={() => setQty(item, item.qty - 1)}>
              <Image src="/product/qty-minus.svg" width={9.33333} height={1.33333} alt="" />
            </button>
            <output aria-live="polite">{item.qty}</output>
            <button type="button" aria-label={copy.more} disabled={item.qty >= maxQty} onClick={() => setQty(item, item.qty + 1)}>
              <Image src="/product/qty-plus.svg" width={9.33333} height={9.33333} alt="" />
            </button>
          </div>
          <button type="button" className={styles.remove} aria-label={`${copy.remove}: ${name}`} onClick={remove}>{copy.remove}</button>
        </div>
      </div>
      <p className={styles.price}><Mixed text={money(unitPrice(item) * item.qty)} /></p>
    </li>
  );
}

export function BagView({ locale }: Localized) {
  const copy = bagCopy(locale);
  const { href } = site(locale);
  const items = useBag();
  const [asked, setAsked] = useState(false);
  const region = useRef<HTMLDivElement>(null);

  if (!items) return <div className={styles.waiting} />;

  const total = items.reduce((sum, item) => sum + unitPrice(item) * item.qty, 0);
  const free = total > freeShipping;
  return (
    <div ref={region} className={styles.view} tabIndex={-1}>
      {items.length === 0 ?
        <div className={styles.empty}>
          <h2>{copy.empty}</h2>
          <p>{copy.emptyText}</p>
          <ButtonLink tone="dark" href={href("shop")}>{copy.shop}</ButtonLink>
        </div> :
        <div className={styles.layout}>
          <ul className={styles.lines} aria-label={copy.items}>
            {items.map(item => (
              <Line key={lineId(item)} locale={locale} item={item} remove={() => { removeLine(item); region.current?.focus(); }} />
            ))}
          </ul>
          <section className={styles.summary} aria-labelledby="summary">
            <h2 id="summary">{copy.summary}</h2>
            <div className={styles.goal}>
              <p><Mixed text={free ? copy.reached : copy.away(money(Math.max(1, freeShipping - total)))} /></p>
              <span aria-hidden><span style={{ width: `${Math.min(100, total / freeShipping * 100)}%` }} /></span>
            </div>
            <dl>
              <div><dt>{copy.subtotal}</dt><dd><Mixed text={money(total)} /></dd></div>
              <div><dt>{copy.shipping}</dt><dd>{free ? copy.free : copy.later}</dd></div>
              <div className={styles.total}><dt>{copy.total}</dt><dd><Mixed text={money(total)} /></dd></div>
            </dl>
            <button type="button" className={styles.checkout} onClick={() => setAsked(true)}>{copy.checkout}</button>
            <p role="status" className={styles.status}>
              {asked && <>{copy.soon} <a href={contact.whatsapp} target="_blank" rel="noreferrer">{copy.whatsapp}</a></>}
            </p>
            {items.some(item => item.kind === "lotion" && item.gift) && <p className={styles.wrap}>{copy.wrap}</p>}
            <Link href={href("shop")} className={styles.keep}>{copy.keep}</Link>
          </section>
        </div>}
    </div>
  );
}
