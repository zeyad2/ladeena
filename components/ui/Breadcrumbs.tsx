import Link from "next/link";
import { site, type Localized } from "@/components/site";
import styles from "./Breadcrumbs.module.css";

type Crumb = { href?: string; label: string };
type Props = Localized & { trail?: Crumb[]; current: string; className?: string };

export function Breadcrumbs({ locale, trail = [], current, className = "" }: Props) {
  const { ar, home } = site(locale);
  const items: Crumb[] = [{ href: home, label: ar ? "الصفحة الرئيسية" : "Home Page" }, ...trail];
  return (
    <nav aria-label={ar ? "مسار التنقل" : "Breadcrumb"} className={`${styles.crumbs} ${className}`}>
      <ol>
        {items.flatMap(item => [
          <li key={item.label}>{item.href ? <Link href={item.href}>{item.label}</Link> : item.label}</li>,
          <li key={`${item.label}/`} aria-hidden>/</li>,
        ])}
        <li aria-current="page">{current}</li>
      </ol>
    </nav>
  );
}
