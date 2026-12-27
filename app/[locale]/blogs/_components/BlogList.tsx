"use client";

import { useState } from "react";
import type { Localized } from "@/components/site";
import { BlogCard } from "./BlogCard";
import { blogCopy, listing, topics, type Topic } from "./content";
import styles from "./BlogList.module.css";

export function BlogList({ locale }: Localized) {
  const copy = blogCopy(locale);
  const [topic, setTopic] = useState<Topic>();
  return (
    <section className={styles.section} aria-label={copy.crumb}>
      <div className={styles.tabs} role="group" aria-label={copy.filter}>
        <button type="button" aria-pressed={!topic} onClick={() => setTopic(undefined)}>{copy.all}</button>
        {topics.map(id => (
          <button key={id} type="button" aria-pressed={topic === id} onClick={() => setTopic(id)}>{copy.topics[id]}</button>
        ))}
      </div>
      <ul className={styles.grid} aria-live="polite">
        {listing.map((item, i) => (!topic || item.topic === topic) &&
          <li key={i} data-repeat={i >= topics.length}><BlogCard locale={locale} slug={item.slug} /></li>)}
      </ul>
    </section>
  );
}
