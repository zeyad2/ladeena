"use client";

import Image from "next/image";
import Link from "next/link";
import { useId, useRef, type ReactNode, type RefObject } from "react";
import { site, type Localized } from "@/components/site";
import { CountrySelect } from "./CountrySelect";
import styles from "./Form.module.css";

export function Fields({ children }: { children: ReactNode }) {
  return <div className={styles.fields}>{children}</div>;
}

export function Field({ label, required, wide, children }: { label: string; required?: boolean; wide?: boolean; children: ReactNode }) {
  return (
    <label className={styles.field} data-wide={wide ?? false}>
      <span>{label}{required && <> <span className={styles.required} aria-hidden>*</span></>}</span>
      {children}
    </label>
  );
}

export function PhoneField({ locale, label, placeholder }: Localized & { label: string; placeholder?: string }) {
  const id = useId();
  const box = useRef<HTMLDivElement>(null);
  return (
    <div className={styles.field}>
      <label htmlFor={id}>{label} <span className={styles.required} aria-hidden>*</span></label>
      <div ref={box} className={styles.phone}>
        <CountrySelect locale={locale} anchor={box} />
        <input id={id} name="phone" type="tel" dir="ltr" autoComplete="tel-national" inputMode="tel" required placeholder={placeholder} />
      </div>
    </div>
  );
}

export function SubmitButton({ children }: { children: ReactNode }) {
  return <button type="submit" className={styles.submit}>{children}</button>;
}

const thanks = {
  en: {
    title: ["Thank You For", "Your Submission"],
    body: "Our team will be in touch with you soon to go over the next steps for your order.",
    home: "Back to Home Page", close: "Close",
  },
  ar: {
    title: ["شكرًا لكِ على", "إرسال طلبكِ"],
    body: "سيتواصل معكِ فريقنا قريبًا لمناقشة الخطوات التالية لطلبكِ.",
    home: "العودة إلى الصفحة الرئيسية", close: "إغلاق",
  },
};

export function ThanksDialog({ locale, body, ref }: Localized & { body?: string; ref: RefObject<HTMLDialogElement | null> }) {
  const copy = thanks[locale];
  const id = useId();
  const close = () => ref.current?.close();
  return (
    <dialog ref={ref} className={styles.thanks} aria-labelledby={id}
      onClick={event => { if (event.target === event.currentTarget) close(); }}>
      <picture className={styles.ribbon}>
        <source media="(max-width: 767px)" srcSet="/corporate/thanks-ribbon-mobile.svg" />
        <Image src="/corporate/thanks-ribbon.svg" width={1125} height={657.006} alt="" />
      </picture>
      <button type="button" className={styles.close} aria-label={copy.close} onClick={close}>
        <Image src="/close.svg" width={32} height={32} alt="" />
      </button>
      <div className={styles.message}>
        <h2 id={id}>{copy.title.map(line => <span key={line}>{line}</span>)}</h2>
        <p>{body ?? copy.body}</p>
        <Link href={site(locale).home}>{copy.home}</Link>
      </div>
    </dialog>
  );
}
