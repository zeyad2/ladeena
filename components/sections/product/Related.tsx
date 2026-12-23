"use client";

import { useEffect, useRef, useState } from "react";
import { site, type Localized } from "@/components/site";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { ProductCard } from "@/components/ui/ProductCard";
import { productCopy } from "./content";
import styles from "./Related.module.css";

const products = [0, 1, 2, 3, 4, 5, 6];

export function Related({ locale }: Localized) {
  const copy = productCopy(locale).related;
  const { href } = site(locale);
  const rail = useRef<HTMLUListElement>(null);
  const [view, setView] = useState({ start: 0, size: .41 });

  useEffect(() => {
    const observer = new ResizeObserver(measure);
    if (rail.current) observer.observe(rail.current);
    return () => observer.disconnect();
  }, []);

  function measure() {
    const node = rail.current;
    if (!node) return;
    const range = node.scrollWidth - node.clientWidth;
    const size = Math.min(1, node.clientWidth / node.scrollWidth);
    setView({ size, start: range > 0 ? Math.abs(node.scrollLeft) / range * (1 - size) : 0 });
  }

  return (
    <section className={styles.section} aria-labelledby="related-title">
      <div className={styles.head}>
        <SectionHeading id="related-title" lead={copy.lead} rest={copy.rest}
          line={1} sticker={copy.by}
          action={{ href: href("offers"), label: <><span className={styles.short}>{copy.action[0]}</span><span className={styles.long}>{copy.action[1]}</span></> }} />
      </div>
      <ul ref={rail} className={styles.rail} onScroll={measure} tabIndex={0} aria-label={copy.slider}>
        {products.map(i => {
          const odd = i % 2 === 1;
          return <li key={i}><ProductCard locale={locale} sizes={!odd} tag={odd ? "best" : "sale"} /></li>;
        })}
      </ul>
      <div className={styles.progress} aria-hidden>
        <span style={{ width: `${view.size * 100}%`, insetInlineStart: `${view.start * 100}%` }} />
      </div>
    </section>
  );
}
