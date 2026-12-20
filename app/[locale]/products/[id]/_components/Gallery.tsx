"use client";

import Image from "next/image";
import { useRef, useState, type CSSProperties } from "react";
import serum from "@/public/home/product-serum.png";
import type { Localized } from "@/components/site";
import { productCopy } from "./content";
import styles from "./Gallery.module.css";

const slides = [0, 1, 2, 3];

export function Gallery({ locale }: Localized) {
  const copy = productCopy(locale).gallery;
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <div className={styles.gallery}>
      <div className={styles.stage}>
        <ul className={styles.track} style={{ "--i": active } as CSSProperties}>
          {slides.map(i => (
            <li key={i} aria-hidden={i !== active}>
              <span className={styles.art}>
                <Image src={serum} alt={i === active ? copy.alt : ""} fill sizes="(max-width: 767px) 350px, 671px" priority={i === 0} />
              </span>
            </li>
          ))}
        </ul>
        <button type="button" className={styles.zoom} aria-label={copy.zoom} onClick={() => { setOpen(true); dialog.current?.showModal(); }}>
          <Image src="/product/zoom.svg" width={15} height={15} alt="" />
        </button>
      </div>
      <div className={styles.dots}>
        {slides.map(i => (
          <button key={i} type="button" aria-label={copy.show(i + 1)} aria-current={i === active} onClick={() => setActive(i)} />
        ))}
      </div>
      <dialog ref={dialog} className={styles.dialog} aria-label={copy.alt} onClose={() => setOpen(false)}
        onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
        <div className={styles.large}>
          {open && <Image src={serum} alt={copy.alt} fill sizes="90vmin" />}
        </div>
        <button type="button" className={styles.close} aria-label={copy.close} onClick={() => dialog.current?.close()}>
          <span aria-hidden>×</span>
        </button>
      </dialog>
    </div>
  );
}
