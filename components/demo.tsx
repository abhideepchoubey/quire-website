"use client";

import { useEffect, useState, type PointerEvent } from "react";
import { comboOf } from "@/lib/shortcuts";
import { SHEETS } from "./sheets";

type Tool = "highlight" | "pen" | "stamp";
type Mark = { page: number; x: number; y: number } & ({ tool: "highlight"; to: number } | { tool: "pen"; path: string } | { tool: "stamp" });
type Paper = { marks: Mark[]; gone: number[]; watermark: boolean };

const TOOLS: Record<Tool, { name: string; key: string; hint: string; ink: string }> = {
  highlight: { name: "Highlight", key: "h", hint: "Drag across the words.", ink: "h-[7px] rounded-xs bg-marker" },
  pen: { name: "Pen", key: "p", hint: "Circle something.", ink: "h-[3px] rounded-xs bg-pen" },
  stamp: { name: "Stamp", key: "s", hint: "Click where it goes.", ink: "h-[11px] rounded-[3px] border-2 border-[#1f7a4d]" },
};
const toolNames = Object.keys(TOOLS) as Tool[];

// Phones show one page at a time, tablets two and computers three.
const SHOWN = ["", "max-sm:hidden", "max-lg:hidden"];
const LEAVE_MS = 250;

const buttonLook =
  "flex min-h-11 items-center gap-2 rounded-[9px] px-[11px] text-[15px] font-[560] hover:bg-[#e5eeea] disabled:cursor-default disabled:bg-transparent disabled:opacity-40 aria-pressed:bg-[#d3e7de] aria-pressed:text-[#07513c] sm:px-3.5";

function Ink({ mark }: { mark: Mark }) {
  const { x, y } = mark;
  if (mark.tool === "highlight") return <path d={`M${x} ${y}H${mark.to}`} stroke="#ffd84d" strokeWidth={19} />;
  if (mark.tool === "pen") return <path d={mark.path} fill="none" stroke="#1d3f94" strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" />;
  return (
    <g transform={`translate(${x} ${y}) rotate(-6)`}>
      <rect x={-68} y={-20} width={136} height={40} rx={6} fill="none" stroke="#1f7a4d" strokeWidth={3} />
      <text y={7} textAnchor="middle" fontSize={20} fontWeight={700} fill="#1f7a4d">
        APPROVED
      </text>
    </g>
  );
}

export function Demo() {
  const [tool, setTool] = useState<Tool>("highlight");
  const [paper, setPaper] = useState<Paper>({ marks: [], gone: [], watermark: false });
  const [history, setHistory] = useState<Paper[]>([]);
  const [stroke, setStroke] = useState<Mark | null>(null);
  const [leaving, setLeaving] = useState<number | null>(null);
  const [hint, setHint] = useState("Go on, draw on it.");

  const pages = SHEETS.filter((s) => !paper.gone.includes(s.id));

  function change(next: Partial<Paper>) {
    setHistory((h) => [...h, paper]);
    setPaper({ ...paper, ...next });
  }
  function choose(t: Tool) {
    setTool(t);
    setHint(TOOLS[t].hint);
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = toolNames.find((n) => TOOLS[n].key === comboOf(e));
      if (t) choose(t);
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, []);

  const place = (e: PointerEvent<HTMLElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    return { x: Math.round(e.clientX - box.left), y: Math.round(e.clientY - box.top) };
  };
  function down(e: PointerEvent<HTMLElement>, page: number) {
    if (e.button || leaving) return;
    const at = { page, ...place(e) };
    if (tool === "stamp") return change({ marks: [...paper.marks, { ...at, tool }] });
    e.currentTarget.setPointerCapture(e.pointerId);
    setStroke(tool === "pen" ? { ...at, tool, path: `M${at.x} ${at.y}h.1` } : { ...at, tool, to: at.x });
  }
  function move(e: PointerEvent<HTMLElement>) {
    if (!stroke) return;
    const { x, y } = place(e);
    setStroke((s) => {
      if (s?.tool === "highlight") return { ...s, to: x };
      return s?.tool === "pen" ? { ...s, path: `${s.path}L${x} ${y}` } : s;
    });
  }
  function up() {
    if (stroke) change({ marks: [...paper.marks, stroke] });
    setStroke(null);
  }

  function deletePage() {
    if (leaving) return;
    if (pages.length < 2) return setHint("A document needs one page.");
    const page = pages[matchMedia("(width < 40rem)").matches ? 0 : 1];
    if (!page) return;
    setLeaving(page.id);
    setTimeout(() => {
      change({ gone: [...paper.gone, page.id] });
      setLeaving(null);
      setHint(`Page ${page.id} is gone.`);
    }, LEAVE_MS);
  }
  function undo() {
    const last = history.at(-1);
    if (!last) return;
    setPaper(last);
    setHistory(history.slice(0, -1));
    setHint("As you were.");
  }

  return (
    <div className="mx-auto w-full overflow-hidden rounded-t-2xl bg-desk text-ink [--focus:var(--color-green)] sm:w-[min(1240px,100%-2*max(5vw,18px))]">
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-line bg-[#f4f7f5] px-3.5 py-2.5">
        <div role="toolbar" aria-label="Try the tools" className="mr-auto flex flex-wrap gap-1">
          {toolNames.map((t) => (
            <button key={t} type="button" className={buttonLook} aria-pressed={t === tool} onClick={() => choose(t)}>
              <i className={`w-4 ${TOOLS[t].ink}`} />
              {TOOLS[t].name}
            </button>
          ))}
          <button
            type="button"
            className={buttonLook}
            aria-pressed={paper.watermark}
            disabled={leaving !== null}
            onClick={() => {
              change({ watermark: !paper.watermark });
              setHint(paper.watermark ? "And gone." : "On every page.");
            }}
          >
            Watermark
          </button>
          <button type="button" className={buttonLook} onClick={deletePage}>
            Delete page
          </button>
          <button type="button" className={buttonLook} disabled={!history.length || leaving !== null} onClick={undo}>
            Undo
          </button>
        </div>
        <p aria-live="polite" className="px-2 py-1 font-hand text-[23px]/none text-pen max-sm:sr-only">
          {hint}
        </p>
      </div>
      <div className="grid h-[430px] gap-[clamp(12px,2vw,28px)] px-[clamp(14px,2.6vw,34px)] pt-[clamp(16px,2.6vw,34px)] sm:h-[470px] sm:grid-cols-2 lg:h-[clamp(430px,43vw,570px)] lg:grid-cols-3">
        {pages.map(({ id, content }, i) => (
          <article
            key={id}
            aria-label={`Page ${id}`}
            onPointerDown={(e) => down(e, id)}
            onPointerMove={move}
            onPointerUp={up}
            onPointerCancel={up}
            className={`relative h-max min-h-[calc(100%+60px)] cursor-crosshair touch-pan-y overflow-hidden bg-white px-[clamp(16px,2.2vw,32px)] py-[clamp(18px,2.4vw,34px)] font-page text-sm/[1.55] shadow-sheet transition duration-200 select-none ${SHOWN[i]} ${id === leaving ? "translate-y-10 rotate-3 opacity-0" : ""}`}
          >
            {content}
            {paper.watermark && (
              <div aria-hidden className="pointer-events-none absolute inset-0 grid -rotate-45 place-items-center text-[clamp(48px,7vw,96px)] font-bold text-[#b3261e] opacity-20">
                DRAFT
              </div>
            )}
            <svg aria-hidden className="pointer-events-none absolute inset-0 size-full mix-blend-multiply">
              {[...paper.marks, ...(stroke ? [stroke] : [])].map((m, k) => m.page === id && <Ink key={k} mark={m} />)}
            </svg>
          </article>
        ))}
      </div>
    </div>
  );
}
