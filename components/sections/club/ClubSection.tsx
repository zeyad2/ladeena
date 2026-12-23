import { JoinForm } from "@/components/sections/JoinForm";
import { SectionHeading } from "@/components/sections/SectionHeading";
import type { Localized } from "@/components/site";
import { ClubRibbon } from "./ClubRibbon";
import styles from "./ClubSection.module.css";

const copy = {
  en: {
    lead: "Ladeena Girl", rest: "Club", benefits: "Benefits",
    text: "Join Ladeena Girl Club to swap self-care tips, discover new favorites, and connect with girls who share your interests.",
  },
  ar: {
    lead: "مزايا نادي", rest: "لادينه", benefits: "للفتيات",
    text: "انضمي إلى نادي فتيات لادينه لتتبادلي نصائح العناية بنفسك، وتكتشفي أشياء جديدة تحبّينها، وتتواصلي مع فتيات يشاركنك اهتماماتك.",
  },
};

export function ClubSection({ locale }: Localized) {
  const { lead, rest, benefits, text } = copy[locale];
  return (
    <section className={styles.club} aria-labelledby="club-title">
      <div className={styles.head}>
        <SectionHeading id="club-title" lead={lead} rest={rest} text={text} sticker={benefits} />
        <JoinForm locale={locale} className={styles.form} />
      </div>
      <ClubRibbon locale={locale} />
    </section>
  );
}
