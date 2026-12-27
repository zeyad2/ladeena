"use client";

import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { useState } from "react";
import classic from "@/public/home/scent-classic-floral.jpg";
import floral from "@/public/home/scent-floral-fruity.jpg";
import fresh from "@/public/home/scent-fresh-summery.jpg";
import oriental from "@/public/home/scent-oriental-oud.jpg";
import powdery from "@/public/home/scent-powdery-clean.jpg";
import sweet from "@/public/home/scent-sweet-warm.jpg";
import { site, type Destination, type Localized } from "@/components/site";
import styles from "./ScentPanels.module.css";

const scents: [Destination, StaticImageData][] = [
  ["classic", classic], ["floral", floral], ["powdery", powdery],
  ["sweet", sweet], ["oriental", oriental], ["fresh", fresh],
];

export function ScentPanels({ locale }: Localized) {
  const { href, label } = site(locale);
  const [active, setActive] = useState<Destination>("fresh");
  return (
    <ul className={styles.panels} onPointerLeave={event => {
      if (event.pointerType === "mouse") setActive("fresh");
    }}>
      {scents.map(([id, image]) => (
        <li key={id} data-active={active === id} onPointerEnter={event => {
          if (event.pointerType === "mouse") setActive(id);
        }}>
          <Link href={href(id)} onFocus={event => {
            if (event.currentTarget.matches(":focus-visible")) setActive(id);
          }} onClick={event => {
            if (active !== id) {
              event.preventDefault();
              setActive(id);
            }
          }}>
            <Image src={image} alt="" fill sizes="(max-width: 767px) 100vw, 53vw" />
            <span className={styles.settled}><Image src={image} alt="" fill sizes="(max-width: 767px) 100vw, 53vw" /></span>
            <span className={styles.name}>{label(id)}</span>
            <Image className={styles.arrow} src="/home/arrow-up-white.svg" width={56} height={56} alt="" />
          </Link>
        </li>
      ))}
    </ul>
  );
}
