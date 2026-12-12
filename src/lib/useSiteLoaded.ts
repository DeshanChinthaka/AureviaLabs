"use client";

import { useSyncExternalStore } from "react";
import { LOADED_EVENT } from "./events";

function subscribe(onChange: () => void) {
  window.addEventListener(LOADED_EVENT, onChange);
  return () => window.removeEventListener(LOADED_EVENT, onChange);
}

const getSnapshot = () => document.documentElement.dataset.loaded === "true";
const getServerSnapshot = () => false;

/** True once the intro loader has finished (or straight away when it is skipped). */
export function useSiteLoaded() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}