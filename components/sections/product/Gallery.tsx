"use client";

import Image, { type StaticImageData } from "next/image";
import { useRef, useState, type CSSProperties } from "react";
import serum from "@/public/home/product-serum.png";
import base from "@/public/product/note-base.jpg";
import mid from "@/public/product/note-mid.jpg";
import top from "@/public/product/note-top.jpg";
import type { Localized } from "@/components/site";
import { productCopy } from "./content";
import styles from "./Gallery.module.css";

type Props = Localized & { art?: { image: StaticImageData; alt: string } };

const noteImages = [top, mid, base];
const notesSlide = 1;

function Notes({ locale }: Localized) {
  const copy = productCopy(locale).notes;
  return (
    <dl className={styles.notes} aria-label={copy.label}>
      {copy.list.map(([name, text], i) => (
        <div key={name}>
          <dt>{name}</dt>
          <dd>{text}</dd>
          <Image src={noteImages[i]} alt="" sizes="(max-width: 767px) 110px, 210px" />
        </div>
      ))}
    </dl>
  );
}

export function Gallery({ locale, art }: Props) {
  const copy = productCopy(locale).gallery;
  const image = art?.image ?? serum;
  const alt = art?.alt ?? copy.alt;
  const slides = art ? [0] : [0, 1, 2, 3];
  const [active, setActive] = useState(0);
  const notes = !art && active === notesSlide;
  const [open, setOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <div className={styles.gallery} data-cover={Boolean(art)}>
      <div className={styles.stage}>
        <ul className={styles.track} style={{ "--i": active } as CSSProperties}>
          {slides.map(i => (
            <li key={i} aria-hidden={i !== active}>
              {!art && i === notesSlide ?
                <Notes locale={locale} /> :
                <span className={styles.art}>
                  <Image src={image} alt={i === active ? alt : ""} fill sizes="(max-width: 767px) 350px, 671px" priority={i === 0} />
                </span>}
            </li>
          ))}
        </ul>
        <button type="button" className={styles.zoom} data-notes={notes} aria-label={copy.zoom} onClick={() => { setOpen(true); dialog.current?.showModal(); }}>
          <Image src="/product/zoom.svg" width={15} height={15} alt="" />
        </button>
      </div>
      {slides.length > 1 &&
        <div className={styles.dots}>
          {slides.map(i => (
            <button key={i} type="button" aria-label={copy.show(i + 1)} aria-current={i === active} onClick={() => setActive(i)} />
          ))}
        </div>}
      <dialog ref={dialog} className={styles.dialog} aria-label={notes ? productCopy(locale).notes.label : alt} onClose={() => setOpen(false)}
        onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
        <div className={styles.large}>
          {open && (notes ? <Notes locale={locale} /> : <Image src={image} alt={alt} fill sizes="90vmin" />)}
        </div>
        <button type="button" className={styles.close} aria-label={copy.close} onClick={() => dialog.current?.close()}>
          <span aria-hidden>×</span>
        </button>
      </dialog>
    </div>
  );
}
