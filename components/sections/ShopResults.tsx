"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";
import { site, type Localized } from "@/components/site";
import { ProductCard } from "@/components/ui/ProductCard";
import { giftCards, initialFilter, shopCopy, shopTiles, type ResultsKind } from "./shopContent";
import styles from "./ShopResults.module.css";

const cards = {
  product: [
    ["sale", true], ["best", false], ["best", false], ["best", false],
    ["best", false], ["sale", false], ["best", false], ["sale", true],
    ["best", false], ["best", false], ["best", false], ["best", false],
  ],
  scent: [
    ["sale", true], ["best", false], ["best", false], ["best", false],
    ["best", false], ["sale", true], ["best", false], ["sale", true],
    ["best", false], ["best", false], ["best", false], ["best", false],
  ],
  routine: [
    ["sale", true], ["best", false], ["best", false], ["best", false],
    ["best", false], ["sale", true], ["best", false], ["sale", true],
    ["best", false], ["best", false], ["best", false], ["best", false],
  ],
} as const;

type FilterKey = "availability" | "scent" | "product" | "price";

const filterOrder: FilterKey[] = ["availability", "product", "scent", "price"];
const pills: Record<ResultsKind, FilterKey[]> = {
  product: ["availability", "scent", "price"],
  scent: ["availability", "product", "price"],
  gift: ["availability", "price"],
  routine: ["availability", "scent", "product", "price"],
};

export function ShopResults({ locale, kind }: Localized & { kind: ResultsKind }) {
  const copy = shopCopy(locale);
  const panel = useId();
  const row = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [list, setList] = useState(false);
  const [chosen, setChosen] = useState<Partial<Record<FilterKey, number>>>(initialFilter[kind]);
  const options: Record<FilterKey, string[]> = {
    ...copy.options,
    product: shopTiles("product", locale).map(tile => tile.label),
  };
  const active = filterOrder.flatMap(key => chosen[key] === undefined ? [] : [{ key, text: options[key][chosen[key]] }]);

  useEffect(() => {
    if (!open) return;
    function outside(event: PointerEvent) {
      if (!row.current?.contains(event.target as Node)) setOpen(false);
    }
    addEventListener("pointerdown", outside);
    return () => removeEventListener("pointerdown", outside);
  }, [open]);

  function choose(key: FilterKey, value: string) {
    setChosen(current => {
      const next = { ...current };
      if (value === "") delete next[key];
      else next[key] = Number(value);
      return next;
    });
  }

  return (
    <section className={styles.results} aria-label={copy.results}>
      <div className={styles.bar}>
        <div className={styles.inner}>
          <div ref={row} className={styles.row} onKeyDown={event => {
            if (event.key !== "Escape" || !open) return;
            setOpen(false);
            row.current?.querySelector("button")?.focus();
          }}>
            <button type="button" className={`${styles.pill} ${styles.filters}`} aria-expanded={open}
              aria-controls={panel} aria-label={copy.filters} onClick={() => setOpen(value => !value)}>
              <Image src="/shop/filter.svg" width={13.5} height={13.5} alt="" />
              <span className={styles.name}>{copy.filters}</span>
              {active.length > 0 && <span className={styles.badge}>{active.length}</span>}
            </button>
            <div id={panel} className={styles.panel} data-open={open}>
              {filterOrder.map(key => (
                <label key={key} className={styles.pill} data-mobile-only={!pills[kind].includes(key)}>
                  {copy.filter[key]}
                  <Image src="/shop/chevron-small.svg" width={7} height={4.317} alt="" />
                  <select aria-label={copy.filter[key]} value={chosen[key]?.toString() ?? ""}
                    onChange={event => choose(key, event.target.value)}>
                    <option value="">{copy.filter[key]}</option>
                    {options[key].map((option, i) => <option key={option} value={i}>{option}</option>)}
                  </select>
                </label>
              ))}
              <label className={styles.sort}>
                <span>{copy.sort}</span>
                <select defaultValue="0" aria-label={copy.sort}>
                  {copy.sortOptions.map((option, i) => <option key={option} value={i}>{option}</option>)}
                </select>
              </label>
            </div>
            <div className={styles.views} role="group" aria-label={copy.view}>
              <button type="button" aria-label={copy.list} aria-pressed={list} onClick={() => setList(true)}>
                <Image src="/shop/view-list.svg" width={25.4813} height={22.5} alt="" />
              </button>
              <button type="button" aria-label={copy.grid} aria-pressed={!list} onClick={() => setList(false)}>
                <Image src="/shop/view-grid.svg" width={25.5} height={25.5} alt="" />
              </button>
            </div>
          </div>
          {active.length > 0 &&
            <ul className={styles.active} aria-label={copy.active}>
              <li className={styles.label}>{copy.active}</li>
              {active.map(({ key, text }) => (
                <li key={key} className={styles.chip}>
                  {text}
                  <button type="button" aria-label={`${copy.remove}: ${text}`} onClick={() => choose(key, "")}>
                    <Image src="/shop/chip-close.svg" width={7} height={11} alt="" />
                  </button>
                </li>
              ))}
              <li><button type="button" className={styles.clear} onClick={() => setChosen({})}>{copy.clear}</button></li>
            </ul>}
        </div>
      </div>
      <ul className={`${styles.inner} ${styles.grid}`} data-view={list ? "list" : "grid"}>
        {kind === "gift" ?
          giftCards.map(([value, image]) => (
            <li key={value}>
              <ProductCard locale={locale} href={`${site(locale).href("gift-cards")}/${value}`}
                art={{ image, value, alt: `${copy.giftCard} ${value} SAR` }} />
            </li>
          )) :
          cards[kind].map(([tag, sizes], i) => (
            <li key={i} data-repeat={i >= 6}><ProductCard locale={locale} tag={tag} sizes={sizes} /></li>
          ))}
      </ul>
    </section>
  );
}
