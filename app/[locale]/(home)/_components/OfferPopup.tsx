"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { site, type Localized } from "@/components/site";
import bow from "@/public/offer/bow.webp";
import ribbon from "@/public/offer/ribbon.webp";
import styles from "./OfferPopup.module.css";

const code = "50LADEENA";
const seen = "ladeena-offer-seen";

export function OfferPopup({ locale }: Localized) {
  const { ar } = site(locale);
  const ref = useRef<HTMLDialogElement>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem(seen)) return;
    let timer = setTimeout(function show() {
      if (document.querySelector("dialog[open]")) {
        timer = setTimeout(show, 3000);
        return;
      }
      sessionStorage.setItem(seen, "true");
      ref.current?.showModal();
      ref.current?.focus();
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  const close = () => ref.current?.close();

  return (
    <dialog ref={ref} tabIndex={-1} className={styles.offer} aria-labelledby="offer-title"
      onClick={event => { if (event.target === event.currentTarget) close(); }}>
      <div className={styles.card}>
        <Image className={styles.ribbon} src={ribbon} alt="" sizes="(max-width: 767px) 90vw, 527px" />
        <Image className={styles.bow} src={bow} alt="" sizes="(max-width: 767px) 91vw, 530px" />
        <h2 id="offer-title">{ar ? "خصم 50%" : "Get 50% Off"}</h2>
        <p>{ar ? "خصم 50% على سلتك عند شراء منتجين" : "Buy 2 and get 50% off your cart"}</p>
        <button type="button" className={styles.code}
          onClick={() => navigator.clipboard?.writeText(code).then(() => setCopied(true), () => {})}>
          <span role="status">
            {copied ? (ar ? "تم نسخ الرمز" : "Code copied") : <>{ar ? "استخدمي الرمز" : "Use Code"} <bdi>{code}</bdi></>}
          </span>
        </button>
      </div>
      <button type="button" className={styles.dismiss} onClick={close}>{ar ? "تجاهل" : "Dismiss"}</button>
      <button type="button" className={styles.close} onClick={close} aria-label={ar ? "إغلاق" : "Close"}>
        <Image src="/close.svg" width={32} height={32} alt="" />
      </button>
    </dialog>
  );
}
