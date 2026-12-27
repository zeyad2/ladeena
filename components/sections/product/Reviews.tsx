"use client";

import Image from "next/image";
import { useId, useLayoutEffect, useRef, useState } from "react";
import { StickerWord } from "@/components/sections/SectionHeading";
import type { Localized } from "@/components/site";
import { useDragScroll } from "@/components/ui/useDragScroll";
import { productCopy } from "./content";
import styles from "./Reviews.module.css";

const reviews = [0, 1, 2, 3, 4];
const middle = 2;

function Stars({ label }: { label: string }) {
  return (
    <span className={styles.stars} role="img" aria-label={label}>
      {[0, 1, 2, 3, 4].map(i => <Image key={i} src="/product/review-star.svg" width={16.5613} height={15.7787} alt="" />)}
    </span>
  );
}

export function Reviews({ locale }: Localized) {
  const copy = productCopy(locale).reviews;
  const id = useId();
  const track = useRef<HTMLUListElement>(null);
  useDragScroll(track);
  const [active, setActive] = useState(middle);
  const current = useRef(middle);

  function center(behavior: ScrollBehavior, index: number) {
    const node = track.current;
    const card = node?.children[index];
    if (!node || !card) return;
    const a = node.getBoundingClientRect();
    const b = card.getBoundingClientRect();
    node.scrollBy({ left: b.left + b.width / 2 - (a.left + a.width / 2), behavior });
  }

  useLayoutEffect(() => {
    const node = track.current;
    if (!node) return;
    center("instant", middle);
    let width = node.clientWidth;
    const observer = new ResizeObserver(() => {
      if (node.clientWidth === width) return;
      width = node.clientWidth;
      center("instant", current.current);
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  function measure() {
    const node = track.current;
    if (!node) return;
    const mid = node.getBoundingClientRect();
    const target = mid.left + mid.width / 2;
    let best = 0;
    let gap = Infinity;
    Array.from(node.children).forEach((card, i) => {
      const rect = card.getBoundingClientRect();
      const distance = Math.abs(rect.left + rect.width / 2 - target);
      if (distance < gap) { gap = distance; best = i; }
    });
    current.current = best;
    setActive(best);
  }

  return (
    <section className={styles.section} aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`} className={styles.title}>
        <strong>{copy.lead} <StickerWord>{copy.word}</StickerWord>{copy.rest && ` ${copy.rest}`}</strong>
        {copy.says && <span>{copy.says}</span>}
      </h2>
      <ul ref={track} className={styles.track} onScroll={measure} tabIndex={0} aria-label={copy.label}>
        {reviews.map(i => (
          <li key={i} data-active={active === i}>
            <article>
              <div className={styles.photo}><Image src="/product/review.png" alt="" fill sizes="(max-width: 767px) 115px, 240px" /></div>
              <div className={styles.body}>
                <blockquote>{copy.quote}</blockquote>
                <footer>
                  <strong>{copy.author}</strong>
                  <span>{copy.role}</span>
                  <Stars label={copy.stars} />
                </footer>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </section>
  );
}
