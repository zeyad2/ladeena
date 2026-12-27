"use client";

import { useEffect, useRef, useState } from "react";
import { site, type Localized } from "@/components/site";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { ProductCard } from "@/components/ui/ProductCard";
import { useDragScroll } from "@/components/ui/useDragScroll";
import { productCopy } from "./content";
import blocks from "@/components/sections/blocks.module.css";
import styles from "./Related.module.css";

const products = [true, false, true, false, true, false, true];

export function Related({ locale }: Localized) {
  const copy = productCopy(locale).related;
  const { href } = site(locale);
  const rail = useRef<HTMLUListElement>(null);
  useDragScroll(rail);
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
    <section className={`${blocks.products} ${styles.section}`} aria-labelledby="related-title">
      <div className={styles.head}>
        <SectionHeading id="related-title" lead={copy.lead} rest={copy.rest}
          line={1} sticker={copy.by}
          action={{ tone: "coral", href: href("offers"), label: <><span className={styles.short}>{copy.action[0]}</span><span className={styles.long}>{copy.action[1]}</span></> }} />
      </div>
      <ul ref={rail} className={styles.rail} onScroll={measure} tabIndex={0} aria-label={copy.slider}>
        {products.map((sizes, i) => <li key={i}><ProductCard locale={locale} sizes={sizes} tag={sizes ? "sale" : "best"} /></li>)}
      </ul>
      <div className={styles.progress} aria-hidden>
        <span style={{ width: `${view.size * 100}%`, insetInlineStart: `${view.start * 100}%` }} />
      </div>
    </section>
  );
}
