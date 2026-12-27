import { Navbar } from "@/components/navigation/Navbar";
import { menus, site, type Destination, type Localized } from "@/components/site";
import { CatalogHead } from "./CatalogHead";
import styles from "./GiftsCatalog.module.css";
import { shopCopy } from "./shopContent";
import { ShopResults } from "./ShopResults";

export function GiftsCatalog({ locale, active = "gifts" }: Localized & { active?: Destination }) {
  return (
    <main className={styles.page}>
      <Navbar locale={locale} />
      <h1 className="sr-only">{site(locale).label(active)}</h1>
      <CatalogHead locale={locale} tabs={["gifts", ...menus.gifts]} allLabel={shopCopy(locale).all} active={active} />
      <div className={styles.results}><ShopResults locale={locale} kind="gift" /></div>
    </main>
  );
}
