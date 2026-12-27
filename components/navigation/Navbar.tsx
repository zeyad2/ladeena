"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { useBag } from "@/components/bag";
import { featured, menuOrder, menus, site, type Localized, type Menu } from "@/components/site";
import { NavigationDialog, type Panel } from "./NavigationDialog";
import styles from "./Navbar.module.css";

export function Navbar({ locale, overlay = false }: Localized & { overlay?: boolean }) {
  const { ar, label, href, home } = site(locale);
  const rest = usePathname().replace(/^\/(en|ar)(?=\/|$)/, "");
  const [active, setActive] = useState<Menu | null>(null);
  const [panel, setPanel] = useState<Panel | null>(null);
  const [anchor, setAnchor] = useState<CSSProperties>();
  const inBag = useBag()?.reduce((sum, item) => sum + item.qty, 0) ?? 0;
  const nav = useRef<HTMLElement>(null);
  const suffix = overlay ? "" : "-dark";
  const logo = overlay ? "" : "-pink";
  const other = ar ? "en" : "ar";

  useEffect(() => {
    if (!active) return;
    function dismiss(event: Event) {
      if (!nav.current?.contains(event.target as Node)) setActive(null);
    }
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
    };
  }, [active]);

  function open(next: Panel) {
    setActive(null);
    setPanel(next);
  }

  return (
    <header className={styles.header} data-open={active !== null}>
      <div className={styles.backdrop} />
      <nav ref={nav} className={styles.nav} data-overlay={overlay} aria-label={ar ? "التنقل الرئيسي" : "Main"}
        onKeyDown={(event) => {
          if (event.key === "Escape" && active) {
            document.getElementById("trigger-" + active)?.focus();
            setActive(null);
          }
        }}
        onClick={(event) => {
          if (!(event.target as Element).closest("[aria-expanded]")) setActive(null);
        }}>
        <div className={styles.brand}>
          <button className={styles.mobile} onClick={() => open("menu")} aria-label={ar ? "القائمة" : "Menu"} aria-haspopup="dialog">
            <Image src={`/menu${suffix}.svg`} alt="" width={24} height={24} />
          </button>
          <Link href={home}>
            <picture>
              <source media="(width < 70rem)" srcSet={`/logo-mobile${logo}.svg`} />
              <Image className={styles.logo} src={`/logo${logo}.svg`} width={124.778} height={46.5645} alt="Ladeena" />
            </picture>
          </Link>
        </div>
        <div className={styles.links}>
          {featured.map(id => <Link key={id} href={href(id)}>{label(id)}</Link>)}
          {menuOrder.map(id => (
            <div key={id} className={styles.group} onBlur={event => {
              if (!event.currentTarget.contains(event.relatedTarget)) setActive(null);
            }}>
              <button id={"trigger-" + id} aria-expanded={active === id} aria-controls={"links-" + id}
                onClick={() => setActive(active === id ? null : id)}>
                {label(id)}
                <Image src={`/down${suffix}.svg`} width={8} height={5} alt="" />
              </button>
              <div className={styles.dropdown} id={"links-" + id} hidden={active !== id}>
                {menus[id].map(item => <Link key={item} href={href(item)}>{label(item)}</Link>)}
              </div>
            </div>
          ))}
        </div>
        <div className={styles.actions}>
          <Link href={href("scent-quiz")} className={styles.quiz}>
            <Image src={`/scent-quiz${ar ? "-ar" : ""}${suffix}.svg`} width={ar ? 64 : 40} height={ar ? 26 : 25} alt={label("scent-quiz")} />
          </Link>
          <Link className={styles.language} href={rest && rest !== "/" ? `/${other}${rest}` : site(other).home}
            hrefLang={other} aria-label={ar ? "English" : "العربية"} dir="ltr">
            <picture>
              <source media="(width < 70rem)" srcSet={`/globe-mobile${suffix}.svg`} />
              <Image src={`/globe${suffix}.svg`} width={14} height={14} alt="" />
            </picture>
            {other.toUpperCase()}
          </Link>
          <button className={styles.search} onClick={() => open("search")} aria-haspopup="dialog">
            <picture>
              <source media="(width < 70rem)" srcSet={`/search-mobile${suffix}.svg`} />
              <Image src="/search-field.svg" width={14} height={14} alt="" />
            </picture>
            <span>{ar ? "بحث" : "Search"}</span>
          </button>
          <button className={styles.pin} onClick={event => {
            const pin = event.currentTarget.getBoundingClientRect();
            const end = ar ? pin.left : document.documentElement.clientWidth - pin.right;
            setAnchor({ "--top": `${pin.top + scrollY + 58}px`, "--room": `${pin.top + 62}px`, "--end": `${end - 31}px` } as CSSProperties);
            open("stores");
          }} aria-haspopup="dialog" aria-expanded={panel === "stores"} aria-label={ar ? "مواقع المتاجر" : "Store Locations"}>
            <picture>
              <source media="(width < 70rem)" srcSet={`/pin-mobile${suffix}.svg`} />
              <Image src={`/pin${suffix}.svg`} width={28} height={28} alt="" />
            </picture>
          </button>
          <Link href={href("bag")} className={styles.bag}>
            <picture>
              <source media="(width < 70rem)" srcSet={`/bag-mobile${suffix}.svg`} />
              <Image src={`/bag${suffix}.svg`} width={24} height={25} alt={label("bag")} />
            </picture>
            {inBag > 0 && <span className={styles.count}>{inBag}</span>}
          </Link>
          <Link href={href("sign-in")} className={styles.account}>
            <Image src={`/account${suffix}.svg`} width={28} height={28} alt={label("sign-in")} />
          </Link>
        </div>
      </nav>
      {panel && <NavigationDialog locale={locale} panel={panel} anchor={anchor} close={() => setPanel(null)} />}
    </header>
  );
}
