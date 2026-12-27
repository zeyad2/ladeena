"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { ribbonArt } from "@/components/sections/club/ClubRibbon";
import { StickerWord } from "@/components/sections/SectionHeading";
import { site, type Localized } from "@/components/site";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { first, quizCopy, type Question } from "./content";
import styles from "./Quiz.module.css";

type AskProps<T> = Localized & { question: Question<T>; submit: string; onAnswer: (next: T) => void };

function Ask<T>({ locale, question, submit, onAnswer }: AskProps<T>) {
  const [chosen, setChosen] = useState("");

  function answer(event: FormEvent) {
    event.preventDefault();
    const option = question.options.find(({ id }) => id === chosen);
    if (option) onAnswer(option.next);
  }

  return (
    <form className={styles.ask} onSubmit={answer}>
      <h1 id="quiz-title" tabIndex={-1}>{question.title[locale]}</h1>
      <div className={styles.options} data-count={question.options.length} role="radiogroup" aria-labelledby="quiz-title" dir="ltr">
        {question.options.map(({ id, image, label }) => (
          <label key={id} className={styles.option}>
            <input type="radio" name="answer" value={id} required className="sr-only" checked={chosen === id} onChange={() => setChosen(id)} />
            <span className={styles.art}>
              <Image src={image} alt="" fill sizes="(max-width: 767px) 140px, 264px" />
              <span dir="auto">{label[locale]}</span>
            </span>
          </label>
        ))}
      </div>
      <button type="submit" className={styles.button}>{submit}</button>
    </form>
  );
}

export function Quiz({ locale }: Localized) {
  const { href } = site(locale);
  const copy = quizCopy[locale];
  const root = useRef<HTMLElement>(null);
  const [started, setStarted] = useState(false);
  const [second, setSecond] = useState<(typeof first)["options"][number]["next"] | null>(null);
  const [match, setMatch] = useState<NonNullable<typeof second>["options"][number]["next"] | null>(null);
  const [loading, setLoading] = useState(false);
  const step = loading ? 3 : match ? 4 : second ? 2 : started ? 1 : 0;
  const shown = useRef(step);

  useEffect(() => {
    if (shown.current === step) return;
    shown.current = step;
    root.current?.querySelector<HTMLElement>("h1")?.focus({ preventScroll: true });
    scrollTo({ top: 0 });
  }, [step]);

  useEffect(() => {
    if (!loading) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = setTimeout(() => setLoading(false), still ? 1000 : 2600);
    return () => clearTimeout(timer);
  }, [loading]);

  function restart() {
    setSecond(null);
    setMatch(null);
    setStarted(false);
  }

  return (
    <section ref={root} className={styles.quiz} data-step={step}>
      {step === 0 && <>
        <h1 tabIndex={-1} className={styles.title}>{copy.title[0]} <StickerWord>{copy.title[1]}</StickerWord></h1>
        <p className={styles.text}><strong>{copy.intro[0]}</strong>{copy.intro[1]}</p>
        <button type="button" className={styles.button} onClick={() => setStarted(true)}>{copy.start}</button>
      </>}
      {step === 1 && <Ask key="first" locale={locale} question={first} submit={copy.next} onAnswer={setSecond} />}
      {step === 2 && second && <Ask key="second" locale={locale} question={second} submit={copy.submit} onAnswer={next => {
        setMatch(next);
        setLoading(true);
      }} />}
      {loading && <>
        <h1 tabIndex={-1}>{copy.loading}<span aria-hidden>.......</span></h1>
        <svg className={styles.ribbon} viewBox={ribbonArt.viewBox} fill="none" aria-hidden>
          <path pathLength={1} d={ribbonArt.pink} />
          <path pathLength={1} d={ribbonArt.black} />
        </svg>
      </>}
      {step === 4 && match && <>
        <h1 tabIndex={-1} className={styles.title}>{copy.match[0]} <StickerWord>{copy.match[1]}</StickerWord></h1>
        <p className={styles.text}><strong>{match.lead[locale]}</strong>{match.text[locale]}</p>
        <h2 className={styles.try}>{copy.try}</h2>
        <ul className={styles.matches} dir="ltr">
          {match.scents.map(({ name, image }) => (
            <li key={name.en}>
              <span className={styles.art}><Image src={image} alt="" fill sizes="264px" /><span>{name[locale]}</span></span>
              <Link href={href("scents")} aria-label={`${copy.shop}: ${name[locale].replace("\n", " ")}`}>
                {copy.shop}<Image src="/quiz/arrow.svg" width={34} height={34} alt="" />
              </Link>
            </li>
          ))}
        </ul>
        <div className={styles.actions}>
          <ButtonLink tone="compact" className={styles.all} href={href("shop")}>{copy.all}</ButtonLink>
          <button type="button" onClick={restart}>{copy.again}<Image src="/quiz/restart.svg" width={16} height={16} alt="" /></button>
        </div>
      </>}
    </section>
  );
}
