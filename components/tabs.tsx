"use client";

import { useRef, type KeyboardEvent } from "react";

type Props<T extends string> = {
  label: string;
  /** Prefix of the ids that connect the tabs to their panels. */
  id: string;
  tabs: { value: T; title: string }[];
  value: T;
  onChange: (value: T) => void;
};

export const tabId = (id: string, value: string) => `${id}-tab-${value}`;
export const panelId = (id: string) => `${id}-panel`;

export function Tabs<T extends string>({ label, id, tabs, value, onChange }: Props<T>) {
  const list = useRef<HTMLDivElement>(null);

  function onKeyDown(e: KeyboardEvent) {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const next = (tabs.findIndex((t) => t.value === value) + step + tabs.length) % tabs.length;
    const tab = tabs[next];
    if (!tab) return;
    onChange(tab.value);
    list.current?.querySelectorAll("button")[next]?.focus();
  }

  return (
    <div ref={list} role="tablist" aria-label={label} onKeyDown={onKeyDown} className="flex flex-wrap gap-1.5">
      {tabs.map((t) => (
        <button
          key={t.value}
          type="button"
          role="tab"
          id={tabId(id, t.value)}
          aria-controls={panelId(id)}
          aria-selected={t.value === value}
          tabIndex={t.value === value ? 0 : -1}
          onClick={() => onChange(t.value)}
          className="min-h-[46px] rounded-[10px] px-[18px] font-semibold text-dim hover:bg-soft aria-selected:bg-marker aria-selected:text-onmarker"
        >
          {t.title}
        </button>
      ))}
    </div>
  );
}
