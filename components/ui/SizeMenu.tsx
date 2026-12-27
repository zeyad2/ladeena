"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import styles from "./SizeMenu.module.css";

type Props = { label: string; options: string[]; value: number; onChange: (value: number) => void };

export function SizeMenu({ label, options, value, onChange }: Props) {
  const id = useId();
  const root = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(value);

  useEffect(() => {
    if (!open) return;
    const outside = (event: Event) => { if (!root.current?.contains(event.target as Node)) setOpen(false); };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
    };
  }, [open]);

  function toggle() {
    setActive(value);
    setOpen(current => !current);
  }
  function choose(index: number) {
    onChange(index);
    setOpen(false);
  }
  function keys(event: KeyboardEvent) {
    const last = options.length - 1;
    if (event.key === "Escape" && open) return setOpen(false);
    if (event.key === "ArrowDown") { if (open) setActive(Math.min(last, active + 1)); else toggle(); }
    else if (event.key === "ArrowUp") { if (open) setActive(Math.max(0, active - 1)); else toggle(); }
    else if (event.key === "Home" && open) setActive(0);
    else if (event.key === "End" && open) setActive(last);
    else if ((event.key === "Enter" || event.key === " ") && open) choose(active);
    else return;
    event.preventDefault();
  }

  return (
    <div className={styles.size} ref={root}>
      <span id={`${id}-label`} className={styles.label}>{label}</span>
      <button type="button" className={styles.value} role="combobox" aria-haspopup="listbox" aria-expanded={open}
        aria-controls={`${id}-list`} aria-labelledby={`${id}-label ${id}-value`}
        aria-activedescendant={open ? `${id}-${active}` : undefined} onClick={toggle} onKeyDown={keys}>
        <span id={`${id}-value`}>{options[value]}</span>
        <Image src="/home/chevron.svg" width={11} height={6} alt="" />
      </button>
      <ul id={`${id}-list`} className={styles.list} role="listbox" aria-labelledby={`${id}-label`} hidden={!open}>
        {options.map((option, i) => (
          <li key={option} id={`${id}-${i}`} role="option" aria-selected={i === value} data-active={i === active}
            onPointerMove={() => setActive(i)} onClick={() => choose(i)}>{option}</li>
        ))}
      </ul>
    </div>
  );
}
