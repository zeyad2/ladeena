"use client";

import Link from "next/link";
import { useId, useState, type FormEvent } from "react";
import { site, type Localized } from "@/components/site";
import { Field, Fields, PhoneField, SubmitButton } from "@/components/ui/Form";
import { accountCopy, type AccountKind } from "./content";
import styles from "./AccountPage.module.css";

export function AccountForm({ locale, kind }: Localized & { kind: AccountKind }) {
  const copy = accountCopy(locale);
  const id = useId();
  const [shown, setShown] = useState(false);
  const [sent, setSent] = useState(false);
  const fresh = kind === "register";

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent(true);
  }

  return (
    <form method="post" className={styles.form} onSubmit={submit}>
      <Fields>
        {fresh && <>
          <Field label={copy.name} required><input name="name" autoComplete="name" required placeholder={copy.nameHint} /></Field>
          <PhoneField locale={locale} label={copy.phone} placeholder="50 123 4567" />
        </>}
        <Field label={copy.email} required wide>
          <input name="email" type="email" autoComplete="email" dir="ltr" required placeholder="name@domain.com" />
        </Field>
        <div className={styles.password}>
          <Field label={copy.password} required>
            <input name="password" type={shown ? "text" : "password"} dir="ltr" required minLength={fresh ? 8 : undefined}
              autoComplete={fresh ? "new-password" : "current-password"} aria-describedby={fresh ? id : undefined} />
          </Field>
          <button type="button" aria-label={shown ? copy.hide : copy.show} aria-pressed={shown} onClick={() => setShown(value => !value)}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden>
              <path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12Z" /><circle cx="12" cy="12" r="3" />{shown && <path d="m4 4 16 16" />}
            </svg>
          </button>
          {fresh && <p id={id}>{copy.rule}</p>}
        </div>
      </Fields>
      <div className={styles.actions}>
        <SubmitButton>{copy[kind].submit}</SubmitButton>
        {!fresh && <Link href={site(locale).href("contact")}>{copy.help}</Link>}
      </div>
      <p role="status" className={styles.status}>{sent && copy.closed}</p>
    </form>
  );
}
