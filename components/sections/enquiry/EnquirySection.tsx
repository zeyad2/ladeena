"use client";

import { useId, useRef, type FormEvent, type ReactNode } from "react";
import { StickerWord } from "@/components/sections/SectionHeading";
import type { Localized } from "@/components/site";
import { SubmitButton, ThanksDialog } from "@/components/ui/Form";
import { enquiryCopy } from "./content";
import styles from "./EnquirySection.module.css";

export function EnquirySection({ locale, onSent, children }: Localized & { onSent?: () => void; children: ReactNode }) {
  const copy = enquiryCopy(locale).form;
  const id = useId();
  const dialog = useRef<HTMLDialogElement>(null);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    event.currentTarget.reset();
    onSent?.();
    dialog.current?.showModal();
  }

  return (
    <section className={styles.section} aria-labelledby={id}>
      <div className={styles.head}>
        <h2 id={id}>
          <strong>{copy.lead} <StickerWord>{copy.word}</StickerWord></strong>
          <span>{copy.rest}</span>
        </h2>
        <p>{copy.text}</p>
      </div>
      <form className={styles.form} onSubmit={submit}>
        {children}
        <SubmitButton>{copy.submit}</SubmitButton>
      </form>
      <ThanksDialog locale={locale} ref={dialog} />
    </section>
  );
}
