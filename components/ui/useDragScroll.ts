"use client";

import { useEffect, type RefObject } from "react";

const slop = 5;

export function useDragScroll(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    let held = false;
    let last = 0;
    let moved = 0;

    function down(event: PointerEvent) {
      moved = 0;
      if (event.pointerType !== "mouse" || event.button !== 0 || node!.scrollWidth <= node!.clientWidth) return;
      held = true;
      last = event.clientX;
    }
    function move(event: PointerEvent) {
      if (!held) return;
      const delta = event.clientX - last;
      last = event.clientX;
      moved += Math.abs(delta);
      if (moved < slop) return;
      node!.dataset.dragging = "true";
      node!.style.scrollSnapType = "none";
      node!.scrollLeft -= delta;
    }
    function release() {
      if (!held) return;
      held = false;
      delete node!.dataset.dragging;
    }
    function touch() {
      node!.style.scrollSnapType = "";
    }
    function click(event: MouseEvent) {
      if (moved < slop || event.detail === 0) return;
      event.preventDefault();
      event.stopPropagation();
    }
    function hold(event: DragEvent) {
      event.preventDefault();
    }

    node.addEventListener("pointerdown", down);
    node.addEventListener("touchstart", touch, { passive: true });
    node.addEventListener("click", click, true);
    node.addEventListener("dragstart", hold);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", release);
    window.addEventListener("pointercancel", release);
    return () => {
      node.removeEventListener("pointerdown", down);
      node.removeEventListener("touchstart", touch);
      node.removeEventListener("click", click, true);
      node.removeEventListener("dragstart", hold);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", release);
      window.removeEventListener("pointercancel", release);
    };
  }, [ref]);
}
