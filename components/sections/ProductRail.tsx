"use client";

import { useEffect, useRef, useState } from "react";
import { type Localized } from "@/components/site";
import { ProductCard } from "@/components/ui/ProductCard";
import { useDragScroll } from "@/components/ui/useDragScroll";
import blocks from "./blocks.module.css";
import styles from "./ProductRail.module.css";

const offers = [true, false, false, false, false, true, false, false];

export function ProductRail({ locale, label, products = offers }: Localized & { label: string; products?: boolean[] }) {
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
    const size = node.clientWidth / node.scrollWidth;
    setView({ size, start: range > 0 ? Math.abs(node.scrollLeft) / range * (1 - size) : 0 });
  }

  return (
    <div className={styles.wrap}>
      <ul ref={rail} className={`${blocks.rail} ${styles.rail}`} onScroll={measure}
        tabIndex={0} aria-label={label}>
        {products.map((sizes, i) => (
          <li key={i} className={styles.item}>
            <ProductCard locale={locale} sizes={sizes} tag={sizes ? "sale" : "best"} />
          </li>
        ))}
      </ul>
      <div className={styles.progress} aria-hidden>
        <span style={{ width: `${view.size * 100}%`, insetInlineStart: `${view.start * 100}%` }} />
      </div>
    </div>
  );
}
