import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import bodyCare from "@/public/home/category-body-care.png";
import gifts from "@/public/home/category-gifts.png";
import sets from "@/public/home/category-sets.jpg";
import yourWay from "@/public/home/category-your-way.jpg";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { site, type Destination, type Localized } from "@/components/site";
import { CategoryMarquee } from "./CategoryMarquee";
import { homeCopy, stickers } from "./content";
import home from "./home.module.css";
import styles from "./CategorySection.module.css";

const categories: [Destination, StaticImageData, string?][] = [
  ["body-care", bodyCare, "shaped"],
  ["perfumes", yourWay, "zoom"],
  ["sets", sets],
  ["gifts", gifts, "shaped"],
  ["your-way", yourWay],
];

export function CategorySection({ locale }: Localized) {
  const { href, label } = site(locale);
  const copy = homeCopy(locale).category;
  const cards = (dup: number) => [...categories, ...categories].map(([id, image, kind], i) => (
    <li key={`${dup}-${i}`} className={styles.card} data-kind={kind}>
      <Link href={href(id)} tabIndex={dup ? -1 : undefined}>
        <Image src={image} alt="" fill sizes="(max-width: 767px) 148px, 302px" />
        <span>{label(id)}</span>
      </Link>
    </li>
  ));
  return (
    <section className={home.section} aria-labelledby="category-title">
      <div className={home.inner}>
        <SectionHeading id="category-title" lead={copy.lead} rest={copy.rest}
          sticker={{ word: copy.by, color: stickers.lilac, line: 1 }}
          action={{ href: href("shop"), label: label("shop") }} />
      </div>
      <CategoryMarquee>
        <ul>{cards(0)}</ul>
        {[1, 2, 3].map(dup => <ul key={dup} aria-hidden>{cards(dup)}</ul>)}
      </CategoryMarquee>
    </section>
  );
}
