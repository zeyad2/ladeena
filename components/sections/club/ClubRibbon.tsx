import type { Localized } from "@/components/site";
import { Reveal } from "@/components/ui/Reveal";
import styles from "./ClubSection.module.css";

type Label = [icon: string | null, text: string, x: number, y: number, angle: number];

// Positions and angles are Figma's, in the 1440px art space.
const en: Label[] = [
  ["shipping", "", 17, 529.8, -27.1], [null, "Free", 56, 509.2, -25.3], [null, "Shipping", 114, 482.2, -16.4],
  ["gift", "", 297.8, 451.6, 11.7], [null, "Gift", 339.2, 461.3, 26.3], [null, "with", 385.8, 482.3, 33.7],
  [null, "your", 436.6, 512.3, 35.4], [null, "Card", 483.9, 545.3, 36.3],
  ["installments", "", 590.1, 618.2, 32.5], [null, "Pay", 628.4, 645.1, 19.1], [null, "in", 673.7, 662.3, 10.3],
  [null, "Installments", 703.7, 669.3, 4.8],
  ["secure", "", 921, 667.5, -22.1], [null, "Secure Payment", 965.5, 649.4, -22.1],
  ["shipping", "", 1211, 544.1, -22.4], [null, "Free Shipping", 1255.4, 525.9, -22.4],
];
const ar: Label[] = [
  ["shipping", "", 149, 467.6, -11.8], [null, "شحن مجاني", 13, 540.6, -26.2],
  ["gift", "", 515, 570, 36.4], [null, "هديتك", 449.2, 534, 36.3], [null, "مع", 418.4, 514, 27.5], [null, "بطاقتك", 329.7, 471, 25.9],
  ["installments", "", 839, 669.7, -8.4], [null, "ادفعي", 779, 674, .3], [null, "بالتقسيط", 660, 650, 11],
  ["secure", "", 1120, 591.3, -22.1], [null, "دفع آمن", 1027.5, 632, -22.1],
  ["shipping", "", 1378.5, 482.5, -22.4], [null, "شحن مجاني", 1238.1, 543.4, -22.4],
];

export const ribbonArt = {
  viewBox: "0 330 1440 412",
  pink: "M-114.5 725L142.0 510.8A403 403 0 0 1 602.5 471.5L839.1 608.8A403 403 0 0 0 1240.8 610.4L1650 377.28",
  black: "M-210 611.5L60.9 462.4A403 403 0 0 1 499.1 494.7L571.3 549.5A403 403 0 0 0 973.7 599.3L1589.5 336",
};

export function ClubRibbon({ locale }: Localized) {
  const rtl = locale === "ar";
  return (
    <Reveal replay className={styles.ribbon}>
      <svg viewBox={ribbonArt.viewBox} preserveAspectRatio="none" fill="none" direction="ltr" aria-hidden="true">
        <path className={styles.pink} pathLength={1} d={ribbonArt.pink} />
        <path className={styles.black} pathLength={1} d={ribbonArt.black} />
        <g className={styles.labels}>
          {(rtl ? ar : en).map(([icon, text, x, y, angle], i) => (
            <g key={i} transform={`translate(${x} ${y}) rotate(${angle})`}>
              {icon ? <image href={`/home/perk-${icon}.svg`} width={32} height={32} /> : <text y={rtl ? 18 : 25}>{text}</text>}
            </g>
          ))}
        </g>
      </svg>
    </Reveal>
  );
}
