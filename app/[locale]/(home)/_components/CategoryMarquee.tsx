"use client";

import { useEffect, useRef, type FocusEvent, type ReactNode } from "react";
import { useDragScroll } from "@/components/ui/useDragScroll";
import styles from "./CategorySection.module.css";

const rest = 1200;

function reveal({ target }: FocusEvent) {
  if (target.matches(":focus-visible")) target.scrollIntoView({ block: "nearest", inline: "center" });
}

export function CategoryMarquee({ children }: { children: ReactNode }) {
  const view = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  useDragScroll(view);

  useEffect(() => {
    const node = view.current;
    const strip = track.current;
    if (!node || !strip) return;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const sign = getComputedStyle(node).direction === "rtl" ? -1 : 1;
    const period = () => strip.firstElementChild!.getBoundingClientRect().width;
    let position = period();
    let written = 0;
    let previous = 0;
    let resume = 0;
    let frame = 0;

    // Scroll offsets are whole pixels, so the track carries the fraction.
    function place(next: number) {
      position = next;
      written = Math.floor(next);
      node!.scrollLeft = sign * written;
      strip!.style.translate = `${-sign * (next - written)}px`;
    }
    function follow() {
      const now = Math.abs(node!.scrollLeft);
      if (Math.abs(now - written) <= 1) return;
      position = written = now;
      strip!.style.translate = "";
      resume = performance.now() + rest;
      if (motion.matches || node!.matches(":has(:focus-visible)")) return;
      const loop = period();
      if (now < 1) place(loop);
      else if (now > node!.scrollWidth - node!.clientWidth - 1) place(now - loop);
    }
    function tick(time: number) {
      const elapsed = Math.min(time - previous, 100);
      previous = time;
      frame = requestAnimationFrame(tick);
      if (time < resume || node!.matches(":hover, :has(:focus-visible), [data-dragging]")) return;
      const loop = period();
      const seconds = node!.clientWidth < 768 ? 32 : 55;
      place(loop + (position + loop * elapsed / (seconds * 1000)) % loop);
    }

    let visible = false;
    function update() {
      cancelAnimationFrame(frame);
      if (!visible || motion.matches) return;
      previous = performance.now();
      frame = requestAnimationFrame(tick);
    }
    if (!motion.matches) place(position);
    else position = 0;
    motion.addEventListener("change", update);
    node.addEventListener("scroll", follow, { passive: true });
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    observer.observe(node);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", update);
      cancelAnimationFrame(frame);
      node.removeEventListener("scroll", follow);
      strip.style.translate = "";
    };
  }, []);

  return (
    <div ref={view} className={styles.marquee} onFocus={reveal}>
      <div ref={track} className={styles.track}>{children}</div>
    </div>
  );
}
