import { site, type Localized } from "@/components/site";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { BlogCard } from "../../_components/BlogCard";
import { blogCopy, listing } from "../../_components/content";
import styles from "./RelatedBlogs.module.css";

export function RelatedBlogs({ locale }: Localized) {
  const copy = blogCopy(locale).related;
  return (
    <section className={styles.section} aria-labelledby="related-blogs">
      <div className={styles.head}>
        <h2 id="related-blogs"><strong>{copy.lead}</strong><span>{copy.rest}</span></h2>
        <ButtonLink tone="dark" href={site(locale).href("blogs")} className={styles.action}>{copy.action}</ButtonLink>
      </div>
      <ul className={styles.rail} tabIndex={0} aria-labelledby="related-blogs">
        {listing.slice(0, 3).map((item, i) => <li key={i}><BlogCard locale={locale} slug={item.slug} short /></li>)}
      </ul>
    </section>
  );
}
