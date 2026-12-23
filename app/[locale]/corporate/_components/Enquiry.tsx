"use client";

import { Fragment, useId, useRef, useState, type FormEvent } from "react";
import { StickerWord } from "@/components/sections/SectionHeading";
import { type Localized } from "@/components/site";
import { Field, Fields, PhoneField, SubmitButton, ThanksDialog } from "@/components/ui/Form";
import { corporateCopy } from "./content";
import styles from "./Enquiry.module.css";

export function Enquiry({ locale }: Localized) {
  const copy = corporateCopy(locale).form;
  const id = useId();
  const [partner, setPartner] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    event.currentTarget.reset();
    setPartner(false);
    dialog.current?.showModal();
  }

  const select = (field: typeof copy.occasion, name: string) => (
    <Field label={field.label} required>
      <select name={name} required defaultValue="">
        <option value="" disabled>{field.placeholder}</option>
        {field.options.map(option => <option key={option}>{option}</option>)}
      </select>
    </Field>
  );

  return (
    <section className={styles.section} aria-labelledby={`${id}-title`}>
      <div className={styles.head}>
        <h2 id={`${id}-title`}>
          <strong>{copy.lead} <StickerWord>{copy.word}</StickerWord></strong>
          <span>{copy.rest}</span>
        </h2>
        <p>{copy.text}</p>
      </div>

      <form className={styles.form} onSubmit={submit}>
        <div className={styles.type} role="radiogroup" aria-label={copy.type}>
          {copy.tabs.map((tab, i) => (
            <label key={tab} data-active={partner === (i === 1)}>
              <input type="radio" name="type" value={i ? "partnership" : "corporate"} className="sr-only"
                checked={partner === (i === 1)} onChange={() => setPartner(i === 1)} />
              <span>{tab}</span>
            </label>
          ))}
        </div>

        <Fields>
          {partner ? <>
            <Field key="company" label={copy.company} required><input name="company" autoComplete="organization" required /></Field>
            <Fragment key="partnership">{select(copy.partnership, "partnership")}</Fragment>
          </> : <>
            <Fragment key="occasion">{select(copy.occasion, "occasion")}</Fragment>
            <Field key="budget" label={copy.budget} required><input name="budget" type="number" min={1} inputMode="numeric" required /></Field>
            <Field key="company" label={copy.company} required><input name="company" autoComplete="organization" required /></Field>
            <Field key="quantity" label={copy.quantity.label} required>
              <input name="quantity" type="number" min={1} inputMode="numeric" required placeholder={copy.quantity.placeholder} />
            </Field>
          </>}
          <Field label={copy.name.label} required><input name="name" autoComplete="name" required placeholder={copy.name.placeholder} /></Field>
          <PhoneField locale={locale} label={copy.phone.label} />
          <Field label={copy.email.label} wide>
            <input name="email" type="email" autoComplete="email" dir="ltr" placeholder={copy.email.placeholder} />
          </Field>
          <Field label={copy.notes} wide><textarea name="notes" /></Field>
        </Fields>

        <SubmitButton>{copy.submit}</SubmitButton>
      </form>

      <ThanksDialog locale={locale} ref={dialog} />
    </section>
  );
}
