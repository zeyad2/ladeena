import Link from "next/link";
import type { ReactNode } from "react";
import { Navbar } from "@/components/navigation/Navbar";
import { CatalogTabs } from "@/components/sections/CatalogTabs";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { help, site, type Localized } from "@/components/site";
import styles from "./HelpPage.module.css";

type Props = Localized & { current: (typeof help)[number]; aside?: ReactNode; children: ReactNode };

export function HelpPage({ locale, current, aside, children }: Props) {
  const { ar, href, label } = site(locale);
  return (
    <main className={styles.page}>
      <Navbar locale={locale} />
      <div className={styles.top}>
        <Breadcrumbs locale={locale} trail={[{ label: ar ? "مساعدة" : "Help" }]} current={label(current)} />
        <CatalogTabs center label={ar ? "مساعدة" : "Help"} className={styles.tabs}>
          <ul>
            {help.map(id => (
              <li key={id}><Link href={href(id)} aria-current={id === current ? "page" : undefined}>{label(id)}</Link></li>
            ))}
          </ul>
        </CatalogTabs>
      </div>
      <div className={styles.layout} data-aside={current === "contact"}>
        <div className={styles.content}>{children}</div>
        {aside}
      </div>
    </main>
  );
}

export function HelpHead({ title, text, as: Tag = "h1" }: { title: readonly string[]; text: string; as?: "h1" | "h2" }) {
  const [first, ...rest] = title;
  return (
    <div className={styles.head}>
      <Tag><strong>{first}</strong>{rest.map(line => <span key={line}>{line}</span>)}</Tag>
      <p>{text}</p>
    </div>
  );
}
