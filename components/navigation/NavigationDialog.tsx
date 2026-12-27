"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { drawerOrder, featured, labels, mapUrl, menus, searchText, site, stores, type Destination, type Localized } from "@/components/site";
import styles from "./NavigationDialog.module.css";

export type Panel = "menu" | "stores" | "search";

export function NavigationDialog({ locale, panel, anchor, close }: Localized & { panel: Panel; anchor?: CSSProperties; close: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const { ar, home } = site(locale);
  const title = {
    stores: ar ? "مواقع المتاجر" : "Store Locations",
    menu: ar ? "القائمة" : "Menu",
    search: ar ? "بحث" : "Search",
  }[panel];

  useEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    if (panel === "search") dialog.querySelector("input")?.focus();
    return () => dialog.close();
  }, [panel]);

  return (
    <dialog className={styles.dialog} data-panel={panel} style={anchor} ref={ref} aria-label={title}
      onClose={e => { if (!e.currentTarget.open) close(); }}
      onClick={e => {
        if (e.target === e.currentTarget || (e.target as Element).closest("a")) ref.current?.close();
      }}>
      <div className={styles.body}>
        <div className={styles.top}>
          {panel === "menu" ?
            <Link href={home}><Image src="/logo-mobile-pink.svg" width={80.3906} height={30} alt="Ladeena" /></Link>
            : <h2>{title}</h2>}
          <button onClick={() => ref.current?.close()} aria-label={ar ? "إغلاق" : "Close"}>
            <picture>
              <source media="(width < 70rem)" srcSet="/close-mobile.svg" />
              <Image src="/close.svg" width={32} height={32} alt="" />
            </picture>
          </button>
        </div>
        {panel === "menu" && <MobileMenu locale={locale} />}
        {panel === "search" && <Search locale={locale} />}
        {panel === "stores" && stores.map(store =>
          <a className={styles.store} key={store[0]} href={mapUrl(store[0])} target="_blank" rel="noreferrer">
            <div><strong>{store[ar ? 1 : 0]}</strong>{store[ar ? 3 : 2]}</div>
            <picture>
              <source media="(max-width: 767px)" srcSet="/location-mobile.svg" />
              <Image src="/location.svg" width={24} height={24} alt="" />
            </picture>
          </a>
        )}
      </div>
    </dialog>
  );
}

function MobileMenu({ locale }: Localized) {
  const { ar, label, home, href } = site(locale);
  return <>
    <nav className={styles.menu}>
      <Link href={home}>{ar ? "الصفحة الرئيسية" : "Home"}</Link>
      {featured.map(id => <Link key={id} href={href(id)}>{label(id)}</Link>)}
      {drawerOrder.map(id =>
        <details key={id} name="categories">
          <summary>{label(id)}<Image src="/expand.svg" width={14} height={9} alt="" /></summary>
          {menus[id].filter(child => child !== id).map(child =>
            <Link key={child} href={href(child)}>{label(child)}</Link>)}
        </details>
      )}
    </nav>
    <div className={styles.login}>
      <Link href={href("sign-in")}>
        <Image src="/profile.svg" width={20} height={20} alt="" />
        {ar ? "تسجيل الدخول" : "Log In"}
      </Link>
      <div className={styles.social}>
        {([["Facebook", process.env.NEXT_PUBLIC_FACEBOOK_URL], ["Instagram", process.env.NEXT_PUBLIC_INSTAGRAM_URL]] as const).map(([name, url]) => {
          const icon = <Image src={`/drawer-${name.toLowerCase()}.svg`} width={28} height={28} alt="" />;
          return url ? <a key={name} aria-label={name} href={url}>{icon}</a> : <span key={name}>{icon}</span>;
        })}
      </div>
    </div>
  </>;
}

function Search({ locale }: Localized) {
  const { label, href, ar } = site(locale);
  const [query, setQuery] = useState("");
  const term = searchText(query);
  const matches = (Object.keys(labels) as Destination[]).filter(id =>
    labels[id].some(value => searchText(value).includes(term)));
  return (
    <div className={styles.results}>
      <input type="search" aria-label={ar ? "بحث" : "Search"} value={query} onChange={e => setQuery(e.target.value)}
        placeholder={ar ? "ابحث عن قسم" : "Find a category or page"} />
      {matches.slice(0, 7).map(id => <Link key={id} href={href(id)}>{label(id)}</Link>)}
      {!matches.length && <p role="status">{ar ? "لا توجد نتائج" : "No matching pages"}</p>}
    </div>
  );
}
