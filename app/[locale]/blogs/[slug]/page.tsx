import { notFound } from "next/navigation";
import { Navbar } from "@/components/navigation/Navbar";
import { site } from "@/components/site";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { articleSections, blogCopy, blogPost, slugs } from "../_components/content";
import styles from "../page.module.css";
import { ArticleBody } from "./_components/ArticleBody";
import { ArticleHeader } from "./_components/ArticleHeader";
import { RelatedBlogs } from "./_components/RelatedBlogs";

export function generateStaticParams() {
  return (["en", "ar"] as const).flatMap(locale => slugs.map(slug => ({ locale, slug })));
}

export default async function BlogPage({ params }: PageProps<"/[locale]/blogs/[slug]">) {
  const { locale, slug } = await params;
  if (locale !== "en" && locale !== "ar") notFound();
  const post = blogPost(slug, locale);
  if (!post) notFound();
  const copy = blogCopy(locale);
  return (
    <main className={styles.page}>
      <Navbar locale={locale} />
      <Breadcrumbs locale={locale} trail={[{ href: site(locale).href("blogs"), label: copy.crumb }]} current={copy.article} className={styles.crumbs} />
      <article>
        <ArticleHeader locale={locale} post={post} />
        <ArticleBody sections={articleSections(locale, post.slug)} />
      </article>
      <RelatedBlogs locale={locale} />
    </main>
  );
}
