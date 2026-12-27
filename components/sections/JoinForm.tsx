"use client";

import { useState } from "react";
import { contact, type Localized } from "@/components/site";

export function JoinForm({ locale, className }: Localized & { className?: string }) {
  const ar = locale === "ar";
  const [draft, setDraft] = useState(false);
  const action = process.env.NEXT_PUBLIC_NEWSLETTER_URL;
  const placeholder = ar ? "عنوان بريدك الإلكتروني" : "Your email address";

  return (
    <form className={className} action={action} method="post" onSubmit={event => {
      if (action) return;
      event.preventDefault();
      const email = new FormData(event.currentTarget).get("email");
      const body = ar ? `أرغب في الانضمام إلى نادي لادينه للفتيات باستخدام ${email}` : `Please sign me up for Ladeena Girl Club at ${email}.`;
      setDraft(true);
      window.location.href = contact.email + "?subject=Ladeena%20Girl%20Club&body=" + encodeURIComponent(body);
    }}>
      <input dir="auto" type="email" name="email" autoComplete="email" placeholder={placeholder}
        aria-label={placeholder} required maxLength={254} onChange={() => setDraft(false)} />
      <button type="submit">{ar ? "انضمي" : "Join"}</button>
      {draft && <p role="status">{ar ? "أرسلي طلبك إلى Hello@ladeena.com لإكمال التسجيل." : "Send the draft to Hello@ladeena.com to complete your request."}</p>}
    </form>
  );
}
