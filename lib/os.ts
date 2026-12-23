"use client";

import { useSyncExternalStore } from "react";

export type OS = "mac" | "windows" | "linux";

export const OS_NAMES: Record<OS, string> = { mac: "Mac", windows: "Windows", linux: "Linux" };

function detect(): OS | null {
  const ua = navigator.userAgent;
  if (/Android|iPhone|iPad/.test(ua)) return null;
  if (/Mac/.test(ua)) return "mac";
  if (/Win/.test(ua)) return "windows";
  return /Linux|X11|CrOS/.test(ua) ? "linux" : null;
}

const never = () => () => {};

/** The visitor's system, or null on phones and while the page is still loading. */
export const useOS = () => useSyncExternalStore(never, detect, () => null);
