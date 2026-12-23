"use client";

import { useRef, useState } from "react";

export function Command({ children }: { children: string }) {
  const code = useRef<HTMLElement>(null);
  const [label, setLabel] = useState("Copy");

  async function copy() {
    try {
      await navigator.clipboard.writeText(children);
      setLabel("Copied");
    } catch {
      if (code.current) getSelection()?.selectAllChildren(code.current);
      setLabel("Selected");
    }
    setTimeout(() => setLabel("Copy"), 1800);
  }

  return (
    <div className="flex w-full items-center gap-2 rounded-xl bg-deeper py-2 pr-2 pl-[18px] text-[#dff0e8] [--focus:var(--color-marker)]">
      <code ref={code} className="min-w-0 flex-1 overflow-x-auto py-2 font-mono text-[15px] whitespace-nowrap">
        {children}
      </code>
      <button type="button" onClick={copy} aria-live="polite" className="min-h-11 min-w-[82px] shrink-0 rounded-lg bg-white/12 px-3.5 text-[15px] font-semibold hover:bg-white/20">
        {label}
      </button>
    </div>
  );
}
