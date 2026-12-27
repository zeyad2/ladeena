"use client";

import { Combobox } from "@base-ui/react/combobox";
import saudiFlag from "country-flag-icons/string/3x2/SA";
import { useEffect, useRef, useState, type RefObject } from "react";
import type { Locale, Localized } from "@/components/site";
import type { Country, CountryGroup } from "./countries";
import styles from "./CountrySelect.module.css";

const text = {
  en: { label: "Country code", search: "Search country or code", empty: "No countries found" },
  ar: { label: "رمز الدولة", search: "ابحثي عن الدولة أو الرمز", empty: "لا توجد نتائج" },
};

const saudi = (locale: Locale): Country =>
  ({ code: "SA", dial: "+966", name: locale === "ar" ? "المملكة العربية السعودية" : "Saudi Arabia", flag: saudiFlag, search: "" });

function Flag({ svg }: { svg: string }) {
  return <span className={styles.flag} aria-hidden style={{ backgroundImage: `url("data:image/svg+xml,${encodeURIComponent(svg)}")` }} />;
}

export function CountrySelect({ locale, anchor }: Localized & { anchor: RefObject<HTMLElement | null> }) {
  const copy = text[locale];
  const trigger = useRef<HTMLButtonElement>(null);
  const [country, setCountry] = useState(() => saudi(locale));
  const [groups, setGroups] = useState<CountryGroup[]>([]);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const form = trigger.current?.form;
    const reset = () => setCountry(saudi(locale));
    form?.addEventListener("reset", reset);
    return () => form?.removeEventListener("reset", reset);
  }, [locale]);

  async function load() {
    if (groups.length) return;
    const { countryGroups } = await import("./countries");
    setGroups(countryGroups(locale));
  }

  async function change(next: boolean) {
    if (next) await load();
    setOpen(next);
  }

  return (
    <Combobox.Root name="dial" items={groups} value={country} onValueChange={next => { if (next) setCountry(next); }}
      open={open} onOpenChange={change} locale={locale} autoHighlight
      itemToStringLabel={(item: Country) => item.search} itemToStringValue={(item: Country) => item.dial}
      isItemEqualToValue={(a: Country, b: Country) => a.code === b.code}>
      <Combobox.Trigger ref={trigger} className={styles.trigger} aria-label={`${copy.label}: ${country.name} ${country.dial}`}
        onPointerEnter={load} onFocus={load}>
        <Flag svg={country.flag} />
        <span dir="ltr">{country.dial}</span>
        <svg width="12" height="8" viewBox="0 0 12 8" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="m1 1.25 5 5 5-5" /></svg>
      </Combobox.Trigger>
      <Combobox.Portal>
        <Combobox.Positioner className={styles.positioner} anchor={anchor} align="start" sideOffset={8} collisionPadding={8}>
          <Combobox.Popup className={styles.popup} aria-label={copy.label}>
            <div className={styles.search}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" aria-hidden><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></svg>
              <Combobox.Input placeholder={copy.search} aria-label={copy.search} />
            </div>
            <Combobox.Empty className={styles.empty}>{copy.empty}</Combobox.Empty>
            <Combobox.List className={styles.list}>
              {(group: CountryGroup) => (
                <Combobox.Group key={group.value} items={group.items}>
                  <Combobox.GroupLabel className={styles.heading}>{group.value}</Combobox.GroupLabel>
                  <Combobox.Collection>
                    {(item: Country) => (
                      <Combobox.Item key={item.code} value={item} className={styles.item}>
                        <Flag svg={item.flag} />
                        <span className={styles.name}>{item.name}</span>
                        <span className={styles.dial} dir="ltr">{item.dial}</span>
                      </Combobox.Item>
                    )}
                  </Combobox.Collection>
                </Combobox.Group>
              )}
            </Combobox.List>
          </Combobox.Popup>
        </Combobox.Positioner>
      </Combobox.Portal>
    </Combobox.Root>
  );
}
