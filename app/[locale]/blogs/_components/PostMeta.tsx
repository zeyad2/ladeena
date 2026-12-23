import Image from "next/image";
import type { Localized } from "@/components/site";
import { blogCopy, type BlogPost } from "./content";
import styles from "./PostMeta.module.css";

type Props = Localized & { post: Pick<BlogPost, "date" | "minutes">; icon?: "clock" | "timer"; className?: string };

export function PostMeta({ locale, post, icon = "clock", className = "" }: Props) {
  const date = new Intl.DateTimeFormat(locale === "ar" ? "ar-u-nu-latn" : "en-US", {
    day: "numeric", month: locale === "ar" ? "long" : "short", year: "numeric", timeZone: "UTC",
  }).format(new Date(post.date));
  return (
    <div className={`${styles.meta} ${className}`}>
      <time dateTime={post.date}>{date}</time>
      <span className={styles.read}>
        <Image src={`/blogs/${icon}.svg`} width={icon === "clock" ? 12.5 : 9.75} height={icon === "clock" ? 12.5 : 11.375} alt="" />
        {blogCopy(locale).minutes(post.minutes)}
      </span>
    </div>
  );
}
