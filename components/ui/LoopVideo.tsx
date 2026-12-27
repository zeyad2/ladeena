"use client";

import { useEffect, useRef } from "react";
import styles from "./LoopVideo.module.css";

export function LoopVideo({ src, className = "" }: { src: string; className?: string }) {
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const node = video.current;
    if (!node) return;
    node.muted = true;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    const update = () => {
      if (visible && !motion.matches) node.play().catch(() => undefined);
      else node.pause();
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    observer.observe(node);
    motion.addEventListener("change", update);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", update);
    };
  }, []);

  return (
    <video ref={video} className={`${styles.video} ${className}`} src={src}
      muted loop playsInline preload="none" aria-hidden tabIndex={-1} />
  );
}
