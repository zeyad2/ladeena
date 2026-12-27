"use client";

import { enquiryCopy } from "@/components/sections/enquiry/content";
import { EnquirySection } from "@/components/sections/enquiry/EnquirySection";
import type { Localized } from "@/components/site";
import { Field, Fields, PhoneField } from "@/components/ui/Form";

export function CreateForm({ locale }: Localized) {
  const copy = enquiryCopy(locale).form;
  return (
    <EnquirySection locale={locale}>
      <Fields>
        <Field label={copy.name.label} required><input name="name" autoComplete="name" required placeholder={copy.name.placeholder} /></Field>
        <PhoneField locale={locale} label={copy.phone.label} />
        <Field label={copy.email.label}>
          <input name="email" type="email" autoComplete="email" dir="ltr" placeholder={copy.email.placeholder} />
        </Field>
        <Field label={copy.budget} required><input name="budget" type="number" min={1} inputMode="numeric" required /></Field>
        <Field label={copy.notes} wide><textarea name="notes" /></Field>
      </Fields>
    </EnquirySection>
  );
}
