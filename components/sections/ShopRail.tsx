"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { site, type Localized } from "@/components/site";
import type { Tile } from "./shopContent";
import styles from "./ShopRail.module.css";

export function ShopRail({ locale, tiles, label }: Localized & { tiles: Tile[]; label: string }) {
  const { href } = site(locale);
  const rail = useRef<HTMLUListElement>(null);
  const [view, setView] = useState({ start: 0, size: .34 });

  useLayoutEffect(() => {
    const node = rail.current;
    if (!node) return;
    const sign = getComputedStyle(node).direction === "rtl" ? -1 : 1;
    const focus = node.querySelector<HTMLElement>("[data-masked=true]")?.parentElement;
    if (focus && node.clientWidth < 768) node.scrollLeft = focus.offsetLeft - node.offsetLeft - (node.clientWidth - focus.offsetWidth) / 2;
    else node.scrollLeft = sign * (node.scrollWidth - node.clientWidth) / 2;
  }, []);

  useEffect(() => {
    const node = rail.current;
    if (!node) return;
    const observer = new ResizeObserver(measure);
    observer.observe(node);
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
    <div className={styles.wrap}>
      <ul ref={rail} className={styles.rail} onScroll={measure} tabIndex={0} aria-label={label}>
        {tiles.map(tile => (
          <li key={tile.id} className={styles.item} aria-hidden={tile.copy}>
            <Link href={href(tile.to)} className={styles.tile} tabIndex={tile.copy ? -1 : undefined}
              data-dim={tile.dim ?? false} data-notched={tile.notched ?? false} data-masked={tile.masked ?? false} data-top={tile.top ?? false}>
              <Image src={tile.image} alt="" fill sizes="(max-width: 767px) 147px, 278px" />
              <span>{tile.label}</span>
            </Link>
          </li>
        ))}
      </ul>
      <div className={styles.progress} aria-hidden>
        <span style={{ width: `${view.size * 100}%`, insetInlineStart: `${view.start * 100}%` }} />
      </div>
    </div>
  );
}
