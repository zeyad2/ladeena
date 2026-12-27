"use client";

import { useState } from "react";
import { flushSync } from "react-dom";
import { enquiryCopy } from "@/components/sections/enquiry/content";
import { EnquirySection } from "@/components/sections/enquiry/EnquirySection";
import { type Localized } from "@/components/site";
import { Field, Fields, PhoneField } from "@/components/ui/Form";
import { corporateCopy } from "./content";
import styles from "./Enquiry.module.css";

export function Enquiry({ locale, partnership = false }: Localized & { partnership?: boolean }) {
  const copy = corporateCopy(locale).form;
  const shared = enquiryCopy(locale).form;
  const [partner, setPartner] = useState(partnership);

  function switchType(next: boolean) {
    if (!document.startViewTransition || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPartner(next);
      return;
    }

    document.startViewTransition(() => flushSync(() => setPartner(next)));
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
    <EnquirySection locale={locale} onSent={() => setPartner(partnership)}>
      <div className={styles.type} role="radiogroup" aria-label={copy.type}>
        {copy.tabs.map((tab, i) => (
          <label key={tab} data-active={partner === (i === 1)}>
            <input type="radio" name="type" value={i ? "partnership" : "corporate"} className="sr-only"
              checked={partner === (i === 1)} onChange={() => switchType(i === 1)} />
            <span>{tab}</span>
          </label>
        ))}
      </div>

      <div className={styles.body} data-partner={partner}>
        <Fields>
          <fieldset className={styles.occasion} disabled={partner}>
            {select(copy.occasion, "occasion")}
          </fieldset>
          <fieldset className={styles.budget} disabled={partner}>
            <Field label={shared.budget} required><input name="budget" type="number" min={1} inputMode="numeric" required /></Field>
          </fieldset>
          <div className={styles.company}>
            <Field label={copy.company} required><input name="company" autoComplete="organization" required /></Field>
          </div>
          <fieldset className={styles.quantity} disabled={partner}>
            <Field label={copy.quantity.label} required>
              <input name="quantity" type="number" min={1} inputMode="numeric" required placeholder={copy.quantity.placeholder} />
            </Field>
          </fieldset>
          <fieldset className={styles.partnership} disabled={!partner}>
            {select(copy.partnership, "partnership")}
          </fieldset>
          <div className={styles.name}>
            <Field label={shared.name.label} required><input name="name" autoComplete="name" required placeholder={shared.name.placeholder} /></Field>
          </div>
          <div className={styles.phone}>
            <PhoneField locale={locale} label={shared.phone.label} />
          </div>
          <Field label={shared.email.label} wide>
            <input name="email" type="email" autoComplete="email" dir="ltr" placeholder={shared.email.placeholder} />
          </Field>
          <Field label={shared.notes} wide><textarea name="notes" /></Field>
        </Fields>
      </div>
    </EnquirySection>
  );
}
