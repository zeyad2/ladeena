import Image from "next/image";
import type { Localized } from "@/components/site";
import authentic from "@/public/story/authentic.jpg";
import feminine from "@/public/story/feminine.jpg";
import nurturing from "@/public/story/nurturing.jpg";
import playful from "@/public/story/playful.jpg";
import softness from "@/public/story/softness.jpg";
import { storyCopy } from "./content";
import styles from "./Values.module.css";

const images = [softness, authentic, nurturing, playful, feminine];

export function Values({ locale }: Localized) {
  const copy = storyCopy(locale).values;
  return (
    <section className={styles.section} aria-labelledby="values">
      <h2 id="values"><strong>{copy.lead}</strong>{copy.rest && <span>{copy.rest}</span>}</h2>
      <ul>
        {images.map((image, i) => (
          <li key={image.src}>
            <Image src={image} alt="" fill sizes="(max-width: 767px) 50vw, 285px" />
            <span>{copy.items[i]}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
