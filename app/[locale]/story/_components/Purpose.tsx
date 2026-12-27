"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { Localized } from "@/components/site";
import { storyCopy } from "./content";
import styles from "./Purpose.module.css";

const cards = ["mission", "vision"] as const;
const art = { mission: [257, 251], vision: [240, 240] };

export function Purpose({ locale }: Localized) {
  const copy = storyCopy(locale);
  const [active, setActive] = useState<(typeof cards)[number]>("mission");
  const root = useRef<HTMLElement>(null);

  function open(id: (typeof cards)[number]) {
    setActive(id);
    requestAnimationFrame(() => root.current?.querySelector<HTMLElement>(`#${id}-panel`)?.focus({ preventScroll: true }));
  }

  return (
    <section ref={root} className={styles.section} data-purpose aria-label={`${copy.mission.title} / ${copy.vision.title}`}>
      <div className={styles.stack}>
        {cards.map(id => (
          <div key={id} className={styles.card} data-kind={id} data-open={active === id}>
            <button type="button" className={styles.strip} hidden={active === id} aria-expanded={false}
              aria-controls={`${id}-panel`} onClick={() => open(id)}>
              <Image src={`/story/${id}.svg`} width={32} height={32} alt="" />
              <span>{copy[id].title}</span>
            </button>
            <div id={`${id}-panel`} className={styles.panel} hidden={active !== id} tabIndex={-1}>
              <Image src={`/story/${id}.svg`} width={art[id][0]} height={art[id][1]} alt="" />
              <div>
                <h2>{copy[id].title}</h2>
                <p>{copy[id].text}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
