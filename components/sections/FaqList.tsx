"use client";

import Image from "next/image";
import { useId, useState } from "react";
import { searchText, type Localized } from "@/components/site";
import { faqCopy } from "./faqContent";
import styles from "./FaqList.module.css";

function Question({ question, answer }: { question: string; answer: string }) {
  const id = useId();
  const [open, setOpen] = useState(false);
  return (
    <div className={styles.card} data-open={open}>
      <h4>
        <button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen(value => !value)}>
          {question}
          <Image src="/corporate/chevron.svg" width={12} height={7.4} alt="" />
        </button>
      </h4>
      <div id={id} className={styles.answer} inert={!open}>
        <p>{answer}</p>
      </div>
    </div>
  );
}

export function FaqList({ locale }: Localized) {
  const copy = faqCopy(locale);
  const [query, setQuery] = useState("");
  const term = searchText(query);
  const groups = copy.groups
    .map(([title, questions]) => [title, questions.filter(([question]) => searchText(question).includes(term))] as const)
    .filter(([, questions]) => questions.length);
  return (
    <div className={styles.list}>
      <label className={styles.search}>
        <Image src="/search-field.svg" width={20} height={20} alt="" />
        <input type="search" aria-label={copy.search} placeholder={copy.search} value={query}
          onChange={event => setQuery(event.target.value)} />
      </label>
      {groups.map(([title, questions]) => (
        <div key={title} className={styles.group}>
          <h3>{title}</h3>
          {questions.map(([question, answer]) => <Question key={question} question={question} answer={answer} />)}
        </div>
      ))}
      <p role="status" className={groups.length ? "sr-only" : ""}>{groups.length ? "" : copy.empty}</p>
    </div>
  );
}
