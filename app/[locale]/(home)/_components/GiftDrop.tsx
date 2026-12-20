"use client";

import { useEffect, useRef, type ReactNode } from "react";

export function GiftDrop({ className, children }: { className: string; children: ReactNode }) {
  const panel = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const node = panel.current;
    if (!node || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (node.getBoundingClientRect().top < innerHeight * .6) return;
    node.dataset.state = "waiting";
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      node.dataset.state = "dropping";
      observer.disconnect();
    }, { threshold: .45 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return <div ref={panel} className={className}>{children}</div>;
}
