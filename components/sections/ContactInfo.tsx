import Image from "next/image";
import { contact, type Localized } from "@/components/site";
import styles from "./ContactInfo.module.css";

export function ContactInfo({ locale }: Localized) {
  const ar = locale === "ar";
  return (
    <aside className={styles.card} aria-labelledby="contact-info">
      <div className={styles.title}>
        <h2 id="contact-info">{ar ? "معلومات الاتصال" : "Contact Info"}</h2>
        <Image src="/help/headset.svg" width={20} height={18} alt="" />
      </div>
      <a href={contact.email}>
        <span><Image src="/help/mail.svg" width={15} height={12} alt="" /></span>
        Hello@ladeena.com
      </a>
      <a href={contact.whatsapp}>
        <span><Image src="/help/chat.svg" width={15} height={15} alt="" /></span>
        {ar ? "واتساب" : "WhatsApp"}
      </a>
    </aside>
  );
}
