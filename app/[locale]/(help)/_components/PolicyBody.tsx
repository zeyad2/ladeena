import type { Localized } from "@/components/site";
import { HelpHead } from "./HelpPage";
import type { privacy } from "./policies";
import styles from "./PolicyBody.module.css";

function rich(text: string) {
  return text.split("**").map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part));
}

function Block({ text }: { text: string }) {
  const [intro, ...items] = text.split("\n- ");
  return <>
    <p>{rich(intro)}</p>
    {items.length > 0 && <ul>{items.map(item => <li key={item}>{item}</li>)}</ul>}
  </>;
}

export function PolicyBody({ locale, policies }: Localized & { policies: typeof privacy }) {
  return policies[locale].map((policy, i) => (
    <article key={policy.text} className={styles.policy}>
      <HelpHead title={policy.title} text={policy.text} as={i ? "h2" : "h1"} />
      {policy.sections.map(([title, body]) => (
        <section key={title}>
          <h3>{title}</h3>
          {body.split("\n\n").map(paragraph => <Block key={paragraph} text={paragraph} />)}
        </section>
      ))}
    </article>
  ));
}
