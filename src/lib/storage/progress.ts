"use client";

import { useSyncExternalStore } from "react";

const storageKey = "dg-reflux-progress-v1";
const eventName = "dg-reflux-progress";
const empty = "[]";
let volatile: string | null = null;

function snapshot() {
  try {return volatile ?? localStorage.getItem(storageKey) ?? empty;}
  catch {return volatile ?? empty;}
}

function subscribe(callback: () => void) {
  window.addEventListener(eventName,callback);
  window.addEventListener("storage",callback);
  return () => {
    window.removeEventListener(eventName,callback);
    window.removeEventListener("storage",callback);
  };
}

function decode(value: string): string[] {
  try {
    const list: unknown = JSON.parse(value);
    return Array.isArray(list) ? list.filter((entry): entry is string=>typeof entry==="string") : [];
  } catch { return []; }
}

function replace(entries: string[]) {
  const value = JSON.stringify([...new Set(entries)]);
  try {localStorage.setItem(storageKey,value);volatile=null;}
  catch {volatile=value;}
  window.dispatchEvent(new Event(eventName));
}

function toggle(id: string) {
  const current = decode(snapshot());
  replace(current.includes(id) ? current.filter(value=>value!==id) : [...current,id]);
}

export const progressId = (category: string, slug: string) => category + ":" + slug;

export function useProgress() {
  const status = useSyncExternalStore(subscribe,snapshot,()=>empty);
  return {done:new Set(decode(status)),toggle,replace};
}
