"use client";

import { useSyncExternalStore } from "react";

export const maxQty = 10;
export const freeShipping = 1299;

type Choices =
  | { kind: "serum"; size?: number }
  | { kind: "lotion"; scent: number; size: number; gift: boolean }
  | { kind: "bundle"; pieces: number }
  | { kind: "card"; value: number; to?: string; email?: string; note?: string };
export type BagItem = Choices & { qty: number };

const key = "ladeena-bag";
const none: BagItem[] = [];
const listeners = new Set<() => void>();
let saved: string | null = null;
let items = none;

const count = (value: unknown, max: number, min = 0) => Number.isInteger(value) && Number(value) >= min && Number(value) <= max;

function valid(item: BagItem) {
  if (!item || !count(item.qty, maxQty, 1)) return false;
  if (item.kind === "serum") return item.size === undefined || count(item.size, 1);
  if (item.kind === "lotion") return count(item.scent, 2) && count(item.size, 2);
  if (item.kind === "bundle") return count(item.pieces, 5 * maxQty, 1);
  return item.kind === "card" && [100, 200, 300, 400, 500, 1000].includes(item.value);
}

function read() {
  let next: string | null = null;
  try { next = localStorage.getItem(key); } catch { return items; }
  if (next === saved) return items;
  saved = next;
  try {
    const list: unknown = JSON.parse(next ?? "[]");
    items = Array.isArray(list) ? list.filter(valid) : none;
  } catch { items = none; }
  return items;
}

function write(next: BagItem[]) {
  items = next;
  const text = JSON.stringify(next);
  try { localStorage.setItem(key, text); saved = text; } catch { /* storage blocked: keep the bag in memory */ }
  listeners.forEach(listener => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => { listeners.delete(listener); window.removeEventListener("storage", listener); };
}

export const lineId = (item: BagItem) => JSON.stringify({ ...item, qty: 0 });

export function addToBag(item: BagItem) {
  const list = read();
  const same = list.find(line => lineId(line) === lineId(item));
  write(same ?
    list.map(line => line === same ? { ...line, qty: Math.min(maxQty, line.qty + item.qty) } : line) :
    [...list, item]);
}

export const setQty = (item: BagItem, qty: number) => write(read().map(line => line === item ? { ...line, qty } : line));
export const removeLine = (item: BagItem) => write(read().filter(line => line !== item));

export function unitPrice(item: BagItem) {
  if (item.kind === "card") return item.value;
  return item.kind === "lotion" ? 110 : 100;
}

// Null until the browser has read the stored bag.
export const useBag = () => useSyncExternalStore<BagItem[] | null>(subscribe, read, () => null);
