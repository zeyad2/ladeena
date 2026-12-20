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
  const start = card.left - track.getBoundingClientRect().left;
  const offset = Math.min(Math.max(start - (view.width - card.width) / 2, 0), period - 1) / period;
  const { duration, direction } = animation.effect!.getTiming();
  animation.currentTime = Math.min(Number(duration) * (direction === "reverse" ? 1 - offset : offset), Number(duration) - 1);
}

export function CategoryMarquee({ children }: { children: ReactNode }) {
  return (
    <div className={styles.marquee} onFocus={revealFocused}>
      <div className={styles.track}>{children}</div>
    </div>
  );
}
