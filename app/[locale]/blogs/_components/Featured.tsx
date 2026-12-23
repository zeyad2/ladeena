import Image from "next/image";
import { site, type Localized } from "@/components/site";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { blogCopy, blogPost } from "./content";
import { PostMeta } from "./PostMeta";
import styles from "./Featured.module.css";

export function Featured({ locale }: Localized) {
  const copy = blogCopy(locale);
  const post = blogPost("evening-unwind", locale);
  if (!post) return null;
  return (
    <section className={styles.section} aria-labelledby="blogs-title">
      <header className={styles.head}>
        <h1 id="blogs-title"><strong>{copy.lead}</strong><span>{copy.rest}</span></h1>
        <p>{copy.text}</p>
      </header>
      <article className={styles.article}>
        <div className={styles.media}>
          <Image src={post.image} alt={post.alt} fill preload sizes="(max-width: 767px) 90vw, 840px" />
        </div>
        <div className={styles.body} dir={locale === "ar" ? "rtl" : "ltr"}>
          <PostMeta locale={locale} post={post} className={styles.meta} />
          <h2>{post.title}</h2>
          <p className={styles.excerpt}>{post.excerpt}</p>
          <p className={styles.credit}><strong>{copy.editor}</strong>{copy.credit}</p>
          <ButtonLink href={`${site(locale).href("blogs")}/${post.slug}`} className={styles.action}>{copy.action}</ButtonLink>
        </div>
      </article>
    </section>
  );
}
