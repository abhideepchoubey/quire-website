"use client";

import { useEffect, useState } from "react";
import { useOS } from "@/lib/os";
import { comboOf, keyLabel, SHORTCUTS } from "@/lib/shortcuts";
import { Heading } from "./ui";

export function Shortcuts() {
  const os = useOS();
  const [picked, setPicked] = useState<boolean | null>(null);
  const [pressed, setPressed] = useState("");
  const mac = picked ?? os === "mac";

  // Keys are only shown here; the browser keeps its own shortcuts.
  useEffect(() => {
    let timer = 0;
    const down = (e: KeyboardEvent) => {
      clearTimeout(timer);
      setPressed(comboOf(e));
    };
    const up = () => {
      clearTimeout(timer);
      timer = window.setTimeout(() => setPressed(""), 350);
    };
    addEventListener("keydown", down);
    addEventListener("keyup", up);
    return () => {
      clearTimeout(timer);
      removeEventListener("keydown", down);
      removeEventListener("keyup", up);
    };
  }, []);

  return (
    <section id="keys" className="bg-marker text-onmarker [--focus:var(--color-onmarker)]">
      <div className="gutter mx-auto max-w-[1376px] py-14 sm:py-24">
        <div className="mb-9 flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
          <div className="grid gap-3">
            <Heading>Every tool has a key</Heading>
            <p className="max-w-[36em]">
              Press one now and it lights up. In Quire, choose <b>Keyboard shortcuts</b> to change any of them.
            </p>
          </div>
          <div role="group" aria-label="Show keys for" className="flex rounded-xl bg-onmarker/10 p-1">
            {[true, false].map((forMac) => (
              <button
                key={String(forMac)}
                type="button"
                aria-pressed={mac === forMac}
                onClick={() => setPicked(forMac)}
                className="min-h-11 rounded-[9px] px-4 text-base font-semibold aria-pressed:bg-onmarker aria-pressed:text-marker"
              >
                {forMac ? "Mac" : "Windows and Linux"}
              </button>
            ))}
          </div>
        </div>
        <div className="grid gap-x-[clamp(20px,3.4vw,52px)] gap-y-8 min-[420px]:grid-cols-2 lg:grid-cols-4">
          {SHORTCUTS.map(({ title, keys }) => (
            <div key={title}>
              <h3 className="mb-2 text-lg font-[660]">{title}</h3>
              <ul>
                {keys.map(([name, combo]) => {
                  const lit = combo === pressed;
                  return (
                    <li key={combo} className={`-mx-1.5 flex min-h-10 items-center justify-between gap-2.5 rounded-lg px-1.5 text-[15px] sm:text-base ${lit ? "bg-onmarker text-white" : ""}`}>
                      {name}
                      <kbd
                        className={`min-w-8 rounded-[7px] bg-white px-2.5 py-2 text-center font-sans text-sm/none font-semibold whitespace-nowrap text-onmarker ${lit ? "translate-y-0.5" : "shadow-[0_2px_0_#1d2a1040]"}`}
                      >
                        {keyLabel(combo, mac)}
                      </kbd>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
