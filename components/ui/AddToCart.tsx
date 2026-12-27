"use client";

import Image from "next/image";
import { useState } from "react";
import { addToBag, lineId, maxQty, removeLine, setQty, useBag, type BagItem } from "@/components/bag";
import type { Localized } from "@/components/site";
import { productCopy } from "./productCopy";
import styles from "./AddToCart.module.css";

export function AddToCart({ locale, item }: Localized & { item: BagItem }) {
  const copy = productCopy(locale);
  const [state, setState] = useState<"idle" | "open" | "closed">("idle");
  const line = useBag()?.find(entry => lineId(entry) === lineId(item));

  if (state !== "open" || !line) {
    return (
      <button type="button" className={styles.add} autoFocus={state === "closed"} data-back={state === "closed"}
        onClick={() => { addToBag(item); setState("open"); }}>{copy.add}</button>
    );
  }
  return (
    <div className={styles.qty} role="group" aria-label={copy.qty}>
      <button type="button" aria-label={copy.less} onClick={() => {
        if (line.qty > 1) return setQty(line, line.qty - 1);
        removeLine(line);
        setState("closed");
      }}>
        <Image src="/product/qty-minus.svg" width={9.33333} height={1.33333} alt="" />
      </button>
      <output aria-live="polite">{line.qty}</output>
      <button type="button" autoFocus aria-label={copy.more} disabled={line.qty >= maxQty} onClick={() => setQty(line, line.qty + 1)}>
        <Image src="/product/qty-plus.svg" width={9.33333} height={9.33333} alt="" />
      </button>
    </div>
  );
}
