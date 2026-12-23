"use client";

import { useSyncExternalStore } from "react";
import { OS_NAMES, type OS } from "./os-names";

export { OS_NAMES, type OS };

const detect = () => (document.documentElement.dataset.os as OS | undefined) ?? null;

const never = () => () => {};

/** The visitor's system, or null on phones and while the page is still loading. */
export const useOS = () => useSyncExternalStore(never, detect, () => null);

// The system chosen on the page lives in the address, so quire.abhideep.shop/#windows
// opens the Windows instructions.
const CHANGED = "quire:system";

function fromAddress(): OS | null {
  const name = location.hash.slice(1);
  return name in OS_NAMES ? (name as OS) : null;
}

function onAddress(notify: () => void) {
  addEventListener("hashchange", notify);
  addEventListener(CHANGED, notify);
  return () => {
    removeEventListener("hashchange", notify);
    removeEventListener(CHANGED, notify);
  };
}

export const useChosenOS = () => useSyncExternalStore(onAddress, fromAddress, () => null);

export function chooseOS(os: OS) {
  history.replaceState(history.state, "", `#${os}`);
  dispatchEvent(new Event(CHANGED));
}
