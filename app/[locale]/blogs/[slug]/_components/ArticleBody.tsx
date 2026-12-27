import type { Section } from "../../_components/content";
import styles from "./Article.module.css";

export function ArticleBody({ sections }: { sections: Section[] }) {
  return (
    <div className={styles.body}>
      {sections.map((section, i) => (
        <section key={i}>
          <p className={styles.kicker}>{section.kicker[0]} <span>•</span> {section.kicker[1]}</p>
          <h2>{section.title}</h2>
          {section.paragraphs.map((text, j) => <p key={j}>{text}</p>)}
          {section.points &&
            <ol className={styles.points}>
              {section.points.map((point, j) => (
                <li key={j}>
                  <h3><span aria-hidden>{j + 1}</span>{point.title}</h3>
                  <p>{point.text}</p>
                </li>
              ))}
            </ol>}
        </section>
      ))}
    </div>
  );
}
