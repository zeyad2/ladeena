import Image from "next/image";
import Link from "next/link";
import { Navbar } from "@/components/navigation/Navbar";
import { site, type Localized } from "@/components/site";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import nurturing from "@/public/story/nurturing.jpg";
import about from "@/public/home/about.png";
import { AccountForm } from "./AccountForm";
import { accountCopy, type AccountKind } from "./content";
import styles from "./AccountPage.module.css";

export function AccountPage({ locale, kind }: Localized & { kind: AccountKind }) {
  const { href, label } = site(locale);
  const copy = accountCopy(locale)[kind];
  const other = kind === "sign-in" ? "register" : "sign-in";
  return (
    <main className={styles.page}>
      <Navbar locale={locale} />
      <Breadcrumbs locale={locale} current={label(kind)} className={styles.crumbs} />
      <div className={styles.layout}>
        <div className={styles.panel}>
          <header>
            <h1><strong>{copy.title[0]}</strong> {copy.title[1]}</h1>
            <p>{copy.text}</p>
          </header>
          <AccountForm locale={locale} kind={kind} />
          <p className={styles.other}>{copy.ask} <Link href={href(other)}>{copy.other}</Link></p>
        </div>
        <div className={styles.photo}>
          <Image src={kind === "sign-in" ? about : nurturing} alt="" fill sizes="(max-width: 1023px) 1px, 50vw" />
        </div>
      </div>
    </main>
  );
}
