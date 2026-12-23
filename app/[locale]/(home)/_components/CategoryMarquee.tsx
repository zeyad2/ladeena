"use client";

import type { FocusEvent, ReactNode } from "react";
import styles from "./CategorySection.module.css";

// Seeks the paused loop so a keyboard-focused card is never offscreen.
function revealFocused(event: FocusEvent<HTMLDivElement>) {
  const link = event.target;
  const track = event.currentTarget.firstElementChild!;
  const animation = track.getAnimations()[0];
  if (!animation || !link.matches(":focus-visible")) return;
  const view = event.currentTarget.getBoundingClientRect();
  const card = link.getBoundingClientRect();
  if (card.left >= view.left && card.right <= view.right) return;
  const period = track.firstElementChild!.getBoundingClientRect().width;
  const bounds = track.getBoundingClientRect();
  const rtl = getComputedStyle(track).direction === "rtl";
  const start = rtl ? bounds.right - card.right : card.left - bounds.left;
  const offset = Math.min(Math.max(start - (view.width - card.width) / 2, 0), period - 1) / period;
  animation.currentTime = Number(animation.effect!.getTiming().duration) * offset;
}

export function CategoryMarquee({ children }: { children: ReactNode }) {
  return (
    <div className={styles.marquee} onFocus={revealFocused}>
      <div className={styles.track}>{children}</div>
    </div>
  );
}
