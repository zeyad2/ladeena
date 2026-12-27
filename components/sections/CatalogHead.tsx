import Link from "next/link";
import { site, type Destination, type Localized } from "@/components/site";
import { CatalogTabs } from "./CatalogTabs";
import { shopCopy } from "./shopContent";
import styles from "./CatalogHead.module.css";

type Props = Localized & { tabs: readonly Destination[]; allLabel?: string; active?: Destination };

export function CatalogHead({ locale, tabs, allLabel, active }: Props) {
  const { home, href, label } = site(locale);
  const copy = shopCopy(locale);
  const [parent] = tabs;
  const current = active ?? parent;
  const tab = tabs.includes(current) ? current : parent;
  return (
    <div className={styles.head}>
      <nav aria-label={copy.crumbs}>
        <ol className={styles.crumbs}>
          <li><Link href={home}>{copy.home}</Link></li>
          <li aria-hidden className={styles.slash}>/</li>
          {current === parent ?
            <li aria-current="page">{label(parent)}</li> :
            <li><Link href={href(parent)} className={styles.parent}>{label(parent)}</Link></li>}
        </ol>
      </nav>
      <CatalogTabs label={copy.categories} className={styles.tabs}>
        <ul>
          {tabs.map(id => (
            <li key={id}>
              <Link href={href(id)} aria-current={id === tab ? (id === current ? "page" : "true") : undefined}>
                {id === parent && allLabel ? allLabel : label(id)}
              </Link>
            </li>
          ))}
        </ul>
      </CatalogTabs>
    </div>
  );
}
