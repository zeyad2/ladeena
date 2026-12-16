import Image from "next/image";
import Link from "next/link";
import { contact, mapUrl, menus, site, stores, type Destination, type Localized } from "@/components/site";
import { Newsletter } from "./Newsletter";
import styles from "./FooterSection.module.css";

const socialLinks = [
  ["Snapchat", process.env.NEXT_PUBLIC_SNAPCHAT_URL, 24],
  ["Instagram", process.env.NEXT_PUBLIC_INSTAGRAM_URL, 30],
  ["TikTok", process.env.NEXT_PUBLIC_TIKTOK_URL, 30],
] as const;

function Payments() {
  return <ul className={styles.payments} aria-label="Payment methods">
    {["Tamara", "Tabby", "Mada", "Apple Pay", "Visa", "Mastercard"].map(name => {
      const key = name.toLowerCase().replace(" ", "-");
      return (
        <li key={name} className={styles[key]}>
          {key === "tabby" ?
            <picture>
              <source media="(max-width: 767px)" srcSet="/tabby-mobile.svg" />
              <Image src="/tabby.svg" width={63} height={26} alt={name} />
            </picture> :
            <Image src={`/${key}.png`} alt={name} width={180} height={100} />}
        </li>
      );
    })}
  </ul>;
}

function Directory({ locale }: Localized) {
  const { label, href, ar } = site(locale);
  function links(items: readonly Destination[]) {
    return items.map(id => <Link key={id} href={href(id)}>{label(id)}</Link>);
  }
  return (
    <nav className={styles.directory} aria-label={ar ? "دليل الموقع" : "Footer"}>
      <div><h3>{ar ? "اكتشف" : "Explore"}</h3>{links(["your-way", "gifts", "blogs", "story"])}</div>
      <div><h3>{ar ? "منتجات" : "Products"}</h3>{links([...menus.shop, "best-seller", "offers"])}</div>
      <div><h3>{ar ? "عائلة العطور" : "Scent Family"}</h3>{links(menus.scents)}</div>
      <div><h3>{ar ? "مساعدة" : "Help"}</h3>
        {links(["shipping", "privacy", "faqs", "contact"])}
        <a href="#stores">{ar ? "موقع المتجر" : "Store location"}</a>
      </div>
      <div id="stores"><h3>{ar ? "مواقع المتاجر" : "Store Location"}</h3>
        {stores.map(store => <a key={store[0]} href={mapUrl(store[0])} target="_blank" rel="noreferrer">{store[ar ? 1 : 0]}</a>)}
      </div>
      <div><h3>{ar ? "حسابك" : "Account"}</h3>{links(["sign-in", "register"])}</div>
      <div><h3>{ar ? "معلومات الاتصال" : "Contact info"}</h3>
        <a href={contact.whatsapp}>{ar ? "واتساب" : "WhatsApp"}</a>
        <a href={contact.email}>{ar ? "بريد إلكتروني" : "Email"}</a>
      </div>
    </nav>
  );
}

export function FooterSection({ locale }: Localized) {
  const { ar, home } = site(locale);
  return (
    <footer className={styles.footer}>
      <Newsletter locale={locale} />
      <div className={styles.surface}>
        <div className={styles.top}>
          <div className={styles.registration}>
            <div>
              <Image src="/register.png" width={42} height={42} alt="" />
              <p><strong>{ar ? "السجل التجاري" : "Commercial Register"}</strong>1010652931</p>
            </div>
            <div>
              <Image src="/tax.png" width={42} height={54} alt="" />
              <p><strong>{ar ? "رقم التعريف الضريبي" : "Tax ID Number"}</strong>314100342600003</p>
            </div>
          </div>
          <Directory locale={locale} />
        </div>
        <div className={styles.bottom} dir="ltr">
          <div className={styles.credit} lang="en">
            <p>© 2026 Ladeena House of Beauty. All rights reserved.<br />Handcrafted with reverence.</p>
            <small>Powered by MKYCOMM.</small>
          </div>
          <Payments />
          <div className={styles.social}>
            {socialLinks.map(([name, url, size]) => {
              const icon = <Image src={`/${name.toLowerCase()}.svg`} width={size} height={size} alt={name} />;
              return url ? <a href={url} key={name} rel="noreferrer" target="_blank">{icon}</a> : <span key={name}>{icon}</span>;
            })}
          </div>
        </div>
        <Link href={home} className={styles.wordmark}>
          <picture>
            <source media="(max-width: 767px)" srcSet="/wordmark-mobile.svg" />
            <Image src="/wordmark.svg" width={1344} height={230} alt="Ladeena" />
          </picture>
        </Link>
      </div>
    </footer>
  );
}
