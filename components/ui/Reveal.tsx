"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";

export function Reveal({ className, replay = false, children }: { className: string; replay?: boolean; children: ReactNode }) {
  const panel = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const node = panel.current;
    if (!node) return;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio >= .45) {
        node.dataset.state = "playing";
        if (!replay) observer.disconnect();
      } else if (!entry.isIntersecting) node.dataset.state = "waiting";
    }, { threshold: [0, .45] });
    const update = () => {
      observer.disconnect();
      if (motion.matches) {
        delete node.dataset.state;
        return;
      }
      node.dataset.state = "waiting";
      observer.observe(node);
    };
    update();
    motion.addEventListener("change", update);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", update);
    };
  }, [replay]);
  return <div ref={panel} className={className}>{children}</div>;
}
