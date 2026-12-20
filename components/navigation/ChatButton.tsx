import Image from "next/image";
import { contact, type Localized } from "@/components/site";
import styles from "./ChatButton.module.css";

export function ChatButton({ locale }: Localized) {
  return (
    <a className={styles.chat} href={contact.whatsapp} target="_blank" rel="noreferrer"
      aria-label={locale === "ar" ? "تواصلي معنا عبر واتساب" : "Chat with us on WhatsApp"}>
      <Image src="/chat-bubble.svg" width={40} height={37} alt="" />
    </a>
  );
}
