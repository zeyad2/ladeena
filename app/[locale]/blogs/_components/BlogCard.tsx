import Image from "next/image";
import Link from "next/link";
import { site, type Localized } from "@/components/site";
import { blogCopy, blogPost } from "./content";
import { PostMeta } from "./PostMeta";
import styles from "./BlogCard.module.css";

export function BlogCard({ locale, slug, short }: Localized & { slug: string; short?: boolean }) {
  const post = blogPost(slug, locale);
  if (!post) return null;
  const copy = blogCopy(locale);
  return (
    <article className={styles.card}>
      <div className={styles.media}>
        <Image src={post.image} alt="" fill sizes="(max-width: 767px) 90vw, (max-width: 1023px) 45vw, 440px" />
      </div>
      <PostMeta locale={locale} post={post} icon="timer" />
      <h3><Link href={`${site(locale).href("blogs")}/${slug}`}>{post.title}</Link></h3>
      <p className={styles.excerpt}>{short ? post.summary ?? post.excerpt : post.excerpt}</p>
      <div className={styles.foot}>
        <span>{copy.author}</span>
        <span className={styles.read} aria-hidden>
          {copy.read}
          <span><Image src="/blogs/arrow.svg" width={15.3333} height={15.3333} alt="" /></span>
        </span>
      </div>
    </article>
  );
}
