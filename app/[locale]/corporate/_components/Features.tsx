import Image from "next/image";
import type { Localized } from "@/components/site";
import { corporateCopy } from "./content";
import styles from "./Features.module.css";

const icons = [
  ["sets", 32.3855, 32.3855],
  ["budget", 32, 32],
  ["boxes", 32, 32],
  ["packaging", 28.6908, 23.3574],
] as const;

export function Features({ locale }: Localized) {
  const copy = corporateCopy(locale).features;
  return (
    <ul className={styles.features}>
      {copy.map((lines, i) => {
        const [name, width, height] = icons[i];
        return (
          <li key={name}>
            <span className={styles.icon}><Image src={`/corporate/${name}.svg`} width={width} height={height} alt="" /></span>
            <p>{lines.map(line => <span key={line}>{line} </span>)}</p>
          </li>
        );
      })}
    </ul>
  );
}
