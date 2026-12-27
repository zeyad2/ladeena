import { Fragment } from "react";
import { StickerWord } from "@/components/sections/SectionHeading";
import styles from "./Intro.module.css";

type Props = { id: string; copy: { lead: string; rest: string; word: string; brand: string; body: string[] }; className?: string; boldOnce?: boolean };

export function Intro({ id, copy, className = "", boldOnce }: Props) {
  return (
    <section className={`${styles.intro} ${className}`} aria-labelledby={id}>
      <h1 id={id}>
        <strong>{copy.lead}</strong>
        <span>{copy.rest} <StickerWord low>{copy.word}</StickerWord></span>
      </h1>
      <div className={styles.body} data-bold={boldOnce ? "once" : "all"}>
        {copy.body.map(text => (
          <p key={text}>
            {text.split(copy.brand).map((part, i) => <Fragment key={i}>{i > 0 && (boldOnce && i > 1 ? copy.brand : <strong>{copy.brand}</strong>)}{part}</Fragment>)}
          </p>
        ))}
      </div>
    </section>
  );
}
