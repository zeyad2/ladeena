import type { ReactNode } from "react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import styles from "./SectionHeading.module.css";

type Props = {
  id: string;
  lead: string;
  rest?: string;
  sticker: string;
  line?: 1 | 2;
  text?: ReactNode;
  action?: { href: string; label: ReactNode; tone?: "compact" | "coral" };
};

export function StickerWord({ children, low }: { children: ReactNode; low?: boolean }) {
  return <span className={`${styles.sticker} ${low ? styles.low : ""}`}>{children}</span>;
}

export function SectionHeading({ id, lead, rest, sticker, line = 2, text, action }: Props) {
  return (
    <div className={styles.head}>
      <div className={styles.copy}>
        <h2 id={id} className={styles.title}>
          <strong>{lead}{line === 1 && <> <StickerWord>{sticker}</StickerWord></>}</strong>{" "}
          {rest !== undefined && <span className={styles.rest}>{rest}{line === 2 && <> <StickerWord low>{sticker}</StickerWord></>}</span>}
        </h2>
        {text && <p className={styles.text}>{text}</p>}
      </div>
      {action && <ButtonLink tone={action.tone ?? "compact"} href={action.href}>{action.label}</ButtonLink>}
    </div>
  );
}
