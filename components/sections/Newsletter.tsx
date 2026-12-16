"use client";

import { useState } from "react";
import { contact, type Localized } from "@/components/site";
import styles from "./FooterSection.module.css";

export function Newsletter({ locale }: Localized) {
  const ar = locale === "ar";
  const [draft, setDraft] = useState(false);
  const action = process.env.NEXT_PUBLIC_NEWSLETTER_URL;
  const placeholder = ar ? "عنوان بريدك الإلكتروني" : "Your email address";

  return (
    <div className={styles.newsletter}>
      <h2>
        <strong>{ar ? "انضمي إلى" : "Join Our"}</strong><br />
        {ar && <span>نادي</span>}
        {ar ? " لادينه للفتيات" : "Ladeena Girl "}
        {!ar && <span>Club</span>}
      </h2>
      <form action={action} method="post" onSubmit={event => {
        if (action) return;
        event.preventDefault();
        const email = new FormData(event.currentTarget).get("email");
        const body = ar ? `أرغب في الانضمام إلى نادي لادينه للفتيات باستخدام ${email}` : `Please sign me up for Ladeena Girl Club at ${email}.`;
        setDraft(true);
        window.location.href = contact.email + "?subject=Ladeena%20Girl%20Club&body=" + encodeURIComponent(body);
      }}>
        <input type="email" name="email" autoComplete="email" placeholder={placeholder}
          aria-label={placeholder} required maxLength={254} onChange={() => setDraft(false)} />
        <button type="submit">{ar ? "شارك" : "Join"}</button>
        {draft && <p role="status">{ar ? "أرسلي طلبك إلى Hello@ladeena.com لإكمال التسجيل." : "Send the draft to Hello@ladeena.com to complete your request."}</p>}
      </form>
    </div>
  );
}
