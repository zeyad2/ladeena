"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";

export function CatalogTabs({ className, label, center, children }: { className: string; label: string; center?: boolean; children: ReactNode }) {
  const nav = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const node = nav.current;
    const active = node?.querySelector("[aria-current]");
    if (!node || !active) return;
    const box = node.getBoundingClientRect();
    const tab = active.getBoundingClientRect();
    if (center) node.scrollLeft += tab.left + tab.width / 2 - box.left - box.width / 2;
    else if (tab.left < box.left) node.scrollLeft -= box.left - tab.left;
    else if (tab.right > box.right) node.scrollLeft += tab.right - box.right;
  }, [center]);

  return <nav ref={nav} aria-label={label} className={className}>{children}</nav>;
}
