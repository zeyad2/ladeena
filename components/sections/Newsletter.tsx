import type { Localized } from "@/components/site";
import { JoinForm } from "./JoinForm";
import styles from "./FooterSection.module.css";

export function Newsletter({ locale }: Localized) {
  const ar = locale === "ar";
  return (
    <div className={styles.newsletter}>
      <h2>
        <strong>{ar ? "انضمي إلى" : "Join Our"}</strong><br />
        {ar && <span>نادي</span>}
        {ar ? " لادينه للفتيات" : "Ladeena Girl "}
        {!ar && <span>Club</span>}
      </h2>
      <JoinForm locale={locale} />
    </div>
  );
}
