"use client";

import { useSyncExternalStore } from "react";

const DONE = "ai-hicheel-done";
const OWNER = "ai-hicheel-owner";
const CHANGE = "ai-hicheel-change";

function get(key: string) {
  try {
    return localStorage.getItem(key) ?? "";
  } catch {
    return "";
  }
}

function set(key: string, value: string) {
  try {
    if (value) localStorage.setItem(key, value);
    else localStorage.removeItem(key);
  } catch {
    // Private browsing: progress is simply not kept.
  }
}

const parse = (value: string) => new Set(value.split(",").filter(Boolean));

function write(done: Set<string>) {
  set(DONE, [...done].join(","));
  window.dispatchEvent(new Event(CHANGE));
}

function subscribe(onChange: () => void) {
  window.addEventListener(CHANGE, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(CHANGE, onChange);
    window.removeEventListener("storage", onChange);
  };
}

/** Finished lessons in this browser, as "course/lesson". */
export function useDone() {
  return parse(useSyncExternalStore(subscribe, () => get(DONE), () => ""));
}

export function addDone(id: string) {
  write(parse(get(DONE)).add(id));
}

/** What this browser holds for the account: its own lessons, or ones finished before signing in. */
export function localDone(uid: string) {
  const owner = get(OWNER);
  return owner && owner !== uid ? new Set<string>() : parse(get(DONE));
}

export function keepDone(uid: string, done: Set<string>) {
  set(OWNER, uid);
  write(done);
}

/** On sign-out, so the next person at this computer does not get these lessons. */
export function clearDone() {
  set(OWNER, "");
  write(new Set());
}
