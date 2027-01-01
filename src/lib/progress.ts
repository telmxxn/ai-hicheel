"use client";

import { useSyncExternalStore } from "react";

const KEY = "ai-hicheel-done";
const CHANGE = "ai-hicheel-change";

/** Finished lessons, kept in this browser only. */
function read() {
  try {
    return localStorage.getItem(KEY) ?? "";
  } catch {
    return "";
  }
}

function subscribe(onChange: () => void) {
  window.addEventListener(CHANGE, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(CHANGE, onChange);
    window.removeEventListener("storage", onChange);
  };
}

export function useDone() {
  const value = useSyncExternalStore(subscribe, read, () => "");
  return new Set(value.split(",").filter(Boolean));
}

export function markDone(id: string) {
  const done = new Set(read().split(",").filter(Boolean)).add(id);
  try {
    localStorage.setItem(KEY, [...done].join(","));
  } catch {
    // Private browsing: progress is simply not kept.
  }
  window.dispatchEvent(new Event(CHANGE));
}
