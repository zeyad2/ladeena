import { Fragment } from "react";
import { StickerWord } from "@/components/sections/SectionHeading";
import type { Localized } from "@/components/site";
import { corporateCopy } from "./content";
import styles from "./Intro.module.css";

export function Intro({ locale }: Localized) {
  const copy = corporateCopy(locale).intro;
  return (
    <section className={styles.intro} aria-labelledby="corporate-title">
      <h1 id="corporate-title">
        <strong>{copy.lead}</strong>
        <span>{copy.rest} <StickerWord low>{copy.word}</StickerWord></span>
      </h1>
      <div className={styles.body}>
        {copy.body.map(text => (
          <p key={text}>
            {text.split(copy.brand).map((part, i) => <Fragment key={i}>{i > 0 && <strong>{copy.brand}</strong>}{part}</Fragment>)}
          </p>
        ))}
      </div>
    </section>
  );
}
