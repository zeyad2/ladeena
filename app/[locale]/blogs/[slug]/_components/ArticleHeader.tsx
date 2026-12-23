import Image from "next/image";
import type { Localized } from "@/components/site";
import type { BlogPost } from "../../_components/content";
import { PostMeta } from "../../_components/PostMeta";
import styles from "./Article.module.css";

export function ArticleHeader({ locale, post }: Localized & { post: BlogPost }) {
  return (
    <header className={styles.header}>
      <div className={styles.media}>
        <Image src={post.image} alt={post.alt} fill preload sizes="(max-width: 767px) 80vw, 1376px" />
      </div>
      <div className={styles.heading}>
        <PostMeta locale={locale} post={post} />
        <h1>{post.title}</h1>
      </div>
      <p>{post.excerpt}</p>
    </header>
  );
}
