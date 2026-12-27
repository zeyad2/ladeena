import * as flags from "country-flag-icons/string/3x2";
import { getCountries, getCountryCallingCode, type CountryCode } from "libphonenumber-js/min";
import type { Locale } from "@/components/site";

export type Country = { code: string; dial: string; name: string; flag: string; search: string };
export type CountryGroup = { value: string; items: Country[] };

const common: CountryCode[] = ["SA", "AE", "KW", "BH", "QA", "OM", "EG"];
const headings = { en: ["Most used", "All countries"], ar: ["الأكثر استخدامًا", "كل الدول"] };

export function countryGroups(locale: Locale): CountryGroup[] {
  const names = (language: Locale) => {
    const [full, short] = (["long", "short"] as const).map(style => new Intl.DisplayNames(language, { type: "region", style }));
    return (code: CountryCode) => (code === "PS" ? short : full).of(code) ?? code;
  };
  const name = names(locale);
  const english = names("en");
  const country = (code: CountryCode): Country => {
    const dial = `+${getCountryCallingCode(code)}`;
    return { code, dial, name: name(code), flag: flags[code], search: `${name(code)} ${english(code)} ${code} ${dial}` };
  };
  const rest = getCountries().filter(code => !common.includes(code)).map(country);
  return [
    { value: headings[locale][0], items: common.map(country) },
    { value: headings[locale][1], items: rest.sort((a, b) => a.name.localeCompare(b.name, locale)) },
  ];
}
