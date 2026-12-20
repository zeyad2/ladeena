import Link from "next/link";
import { Navbar } from "@/components/navigation/Navbar";
import { StickerWord } from "@/components/sections/SectionHeading";
import { site, type Destination, type Localized } from "@/components/site";
import { ShopRail } from "./ShopRail";
import { ShopResults } from "./ShopResults";
import { shopCopy, shopTiles, type ShopKind } from "./shopContent";
import styles from "./ShopCatalog.module.css";

const tabs: Destination[] = ["shop", "body-care", "perfumes", "sets"];

export function ShopCatalog({ locale, kind }: Localized & { kind: ShopKind }) {
  const { home, href, label } = site(locale);
  const copy = shopCopy(locale);
  return (
    <main className={styles.page}>
      <Navbar locale={locale} />
      <div className={`${styles.inner} ${styles.head}`}>
        <nav aria-label={copy.crumbs}>
          <ol className={styles.crumbs}>
            <li><Link href={home}>{copy.home}</Link></li>
            <li aria-hidden className={styles.slash}>/</li>
            <li aria-current="page">{label("shop")}</li>
          </ol>
        </nav>
        <nav aria-label={copy.categories} className={styles.tabs}>
          <ul>
            {tabs.map(id => (
              <li key={id}>
                <Link href={href(id)} aria-current={id === "shop" ? "page" : undefined}>{label(id)}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <section className={styles.intro} aria-labelledby="shop-title">
        <div className={styles.card}>
          <h1 id="shop-title" className={styles.title}>
            <strong>
              {copy.lead}{" "}
              <Link href={href(kind === "product" ? "scents" : "shop")} className={styles.by}>
                <StickerWord word={copy.by} color="var(--color-sky)" />
              </Link>
            </strong>
            <span className={styles.rest}>{copy.rest[kind]}</span>
          </h1>
          <ShopRail locale={locale} tiles={shopTiles(kind, locale)} label={copy.tiles[kind]} />
        </div>
      </section>
      <ShopResults locale={locale} kind={kind} />
    </main>
  );
}
