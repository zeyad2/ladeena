"use client";

import { useRef, type FormEvent } from "react";
import type { Localized } from "@/components/site";
import { Field, Fields, PhoneField, SubmitButton, ThanksDialog } from "@/components/ui/Form";
import styles from "./ContactForm.module.css";

const text = {
  en: {
    name: "Full Name", nameHint: "e.g. Ahmed Mahmoud", phone: "Mobile Number", email: "Email Address", message: "Your Message",
    hint: "Include the details of your enquiry and your order number, if available.",
    submit: "Submit", thanks: "Our team will get back to you shortly.",
  },
  ar: {
    name: "الاسم الكامل", nameHint: "مثال: أحمد محمود", phone: "رقم الجوال", email: "عنوان البريد الإلكتروني", message: "رسالتك",
    hint: "اكتبي تفاصيل استفساركِ ورقم الطلب إن وُجد…",
    submit: "إرسال الطلب", thanks: "سيتواصل معك فريقنا قريباً.",
  },
};

export function ContactForm({ locale }: Localized) {
  const copy = text[locale];
  const dialog = useRef<HTMLDialogElement>(null);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    event.currentTarget.reset();
    dialog.current?.showModal();
  }

  return (
    <>
      <form className={styles.form} onSubmit={submit}>
        <Fields>
          <Field label={copy.name} required><input name="name" autoComplete="name" required placeholder={copy.nameHint} /></Field>
          <PhoneField locale={locale} label={copy.phone} placeholder="50 123 4567" />
          <Field label={copy.email} wide>
            <input name="email" type="email" autoComplete="email" dir="ltr" placeholder="name@domain.com" />
          </Field>
          <Field label={copy.message} required wide><textarea name="message" required placeholder={copy.hint} /></Field>
        </Fields>
        <SubmitButton>{copy.submit}</SubmitButton>
      </form>
      <ThanksDialog locale={locale} ref={dialog} body={copy.thanks} />
    </>
  );
}
