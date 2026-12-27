import Link from "next/link";
import { Navbar } from "@/components/navigation/Navbar";
import { StickerWord } from "@/components/sections/SectionHeading";
import { site, type Destination, type Localized } from "@/components/site";
import { CatalogHead } from "./CatalogHead";
import { ShopRail } from "./ShopRail";
import { ShopResults } from "./ShopResults";
import { shopCopy, shopTiles, type ShopKind } from "./shopContent";
import styles from "./ShopCatalog.module.css";

const tabs: Destination[] = ["shop", "body-care", "perfumes", "sets"];

export function ShopCatalog({ locale, kind, active }: Localized & { kind: ShopKind; active?: Destination }) {
  const { href } = site(locale);
  const copy = shopCopy(locale);
  return (
    <main className={styles.page}>
      <Navbar locale={locale} />
      <CatalogHead locale={locale} tabs={tabs} active={active} />
      <section className={styles.intro} aria-labelledby="shop-title">
        <div className={styles.card}>
          <h1 id="shop-title" className={styles.title}>
            <strong>
              {copy.lead}{" "}
              <Link href={href(kind === "product" ? "scents" : "shop")} className={styles.by}>
                <StickerWord>{copy.by}</StickerWord>
              </Link>
            </strong>
            <span className={styles.rest}>{copy.rest[kind]}</span>
          </h1>
          <ShopRail locale={locale} tiles={shopTiles(kind, locale)} label={copy.tiles[kind]} current={active} start={locale === "ar" ? undefined : kind === "scent" ? "edge" : "middle"} />
        </div>
      </section>
      <ShopResults locale={locale} kind={kind} />
    </main>
  );
}
