"use client";

import { useRef, type ComponentProps } from "react";
import { useDragScroll } from "./useDragScroll";

export function Rail(props: Omit<ComponentProps<"ul">, "ref">) {
  const rail = useRef<HTMLUListElement>(null);
  useDragScroll(rail);
  return <ul ref={rail} tabIndex={0} {...props} />;
}
