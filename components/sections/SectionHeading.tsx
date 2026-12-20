import type { ReactNode } from "react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import styles from "./SectionHeading.module.css";

export type Sticker = { word: string; color: string; line?: 1 | 2 };

type Props = {
  id: string;
  lead: string;
  rest?: string;
  sticker: Sticker;
  text?: ReactNode;
  action?: { href: string; label: ReactNode };
};

export function StickerWord({ word, color }: Sticker) {
  return <span className={styles.sticker} style={{ background: color }}>{word}</span>;
}

export function SectionHeading({ id, lead, rest, sticker, text, action }: Props) {
  const line = sticker.line ?? (rest ? 2 : 1);
  return (
    <div className={styles.head}>
      <div className={styles.copy}>
        <h2 id={id} className={styles.title}>
          <strong>{lead}{line === 1 && <> <StickerWord {...sticker} /></>}</strong>
          {rest !== undefined && <span className={styles.rest}>{rest}{line === 2 && <> <StickerWord {...sticker} /></>}</span>}
        </h2>
        {text && <p className={styles.text}>{text}</p>}
      </div>
      {action && <ButtonLink tone="dark" href={action.href}>{action.label}</ButtonLink>}
    </div>
  );
}
