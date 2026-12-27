import Image from "next/image";
import beach from "@/public/creators/beach.jpg";
import shore from "@/public/creators/shore.jpg";
import sunshade from "@/public/creators/sunshade.jpg";
import home from "@/components/sections/blocks.module.css";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { site, type Localized } from "@/components/site";
import { CenteredRail } from "@/components/ui/CenteredRail";
import { LoopVideo } from "@/components/ui/LoopVideo";
import { homeCopy } from "./content";
import styles from "./CreatorsSection.module.css";

const clips = [[beach, "polka-dots"], [sunshade, "sunshade"], [shore, "shore"]] as const;

export function CreatorsSection({ locale }: Localized) {
  const copy = homeCopy(locale).creators;
  return (
    <section className={home.section} aria-labelledby="creators-title">
      <div className={`${home.inner} ${styles.head}`}>
        <SectionHeading id="creators-title" lead={copy.lead} rest={copy.rest} sticker={copy.brand} text={copy.text}
          action={{ href: site(locale).href("create"), label: copy.action, tone: "coral" }} />
      </div>
      <CenteredRail dir="ltr" className={styles.rail} label={copy.photos}>
        {clips.map(([still, video], i) => (
          <li key={video}>
            <Image src={still} alt={copy.alts[i]} fill sizes="(max-width: 767px) 260px, 33vw" />
            <LoopVideo src={`/videos/${video}.mp4`} />
          </li>
        ))}
      </CenteredRail>
    </section>
  );
}
