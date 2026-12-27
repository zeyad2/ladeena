"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";
import { useDragScroll } from "./useDragScroll";

type Props = { className: string; label: string; dir?: "ltr"; start?: boolean; centerDesktop?: boolean; children: ReactNode };

export function CenteredRail({ className, label, dir, start, centerDesktop, children }: Props) {
  const rail = useRef<HTMLUListElement>(null);
  useDragScroll(rail);

  useLayoutEffect(() => {
    const node = rail.current;
    if (!node || start || (!centerDesktop && !matchMedia("(max-width: 767px)").matches)) return;
    const sign = getComputedStyle(node).direction === "rtl" ? -1 : 1;
    const center = () => { node.scrollLeft = sign * (node.scrollWidth - node.clientWidth) / 2; };
    center();
    if (!centerDesktop) return;
    const observer = new ResizeObserver(center);
    observer.observe(node);
    return () => observer.disconnect();
  }, [start, centerDesktop]);

  return <ul ref={rail} className={className} dir={dir} tabIndex={0} aria-label={label}>{children}</ul>;
}
