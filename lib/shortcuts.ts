// The default keys in Quire. "mod" is Command on a Mac and Ctrl elsewhere.
export const SHORTCUTS: { title: string; keys: [name: string, keys: string][] }[] = [
  {
    title: "Mark up",
    keys: [["Highlight", "h"], ["Underline", "u"], ["Strike through", "k"], ["Pen", "p"], ["Pencil", "b"], ["Marker", "m"], ["Eraser", "e"], ["Note", "n"], ["Stamp", "s"]],
  },
  {
    title: "Edit",
    keys: [["Edit text on the page", "i"], ["Text box", "t"], ["Rectangle", "r"], ["Ellipse", "o"], ["Line", "l"], ["Arrow", "a"], ["Signature", "g"], ["Mark to redact", "x"], ["Select", "v"]],
  },
  {
    title: "Pages",
    keys: [["Delete this page", "mod+backspace"], ["Turn right", "]"], ["Turn left", "["], ["Add a watermark", "mod+shift+k"], ["Find", "mod+f"], ["Zoom in", "mod+="], ["Zoom out", "mod+-"], ["Fit width", "mod+0"], ["Side panel", "mod+b"]],
  },
  {
    title: "Document",
    keys: [["Find any tool", "mod+k"], ["Open", "mod+o"], ["Save", "mod+s"], ["Print", "mod+p"], ["Present full screen", "f11"], ["Undo", "mod+z"], ["Redo", "mod+shift+z"], ["Combine files", "mod+shift+m"], ["Export", "mod+shift+e"], ["Keyboard shortcuts", "f1"]],
  },
];

/** Reads a key press in the same notation, or "" when it cannot be a shortcut. */
export function comboOf(e: KeyboardEvent): string {
  if (e.altKey) return "";
  return [(e.metaKey || e.ctrlKey) && "mod", e.shiftKey && "shift", e.key.toLowerCase()].filter(Boolean).join("+");
}

export function keyLabel(combo: string, mac: boolean): string {
  const mods = combo.split("+");
  const key = mods.pop() ?? "";
  const last = ({ backspace: mac ? "⌫" : "Backspace", "=": "+", "-": "−" } as Record<string, string>)[key] ?? key.toUpperCase();
  if (mac) return `${mods.includes("shift") ? "⇧ " : ""}${mods.includes("mod") ? "⌘ " : ""}${last}`;
  return [...mods.map((m) => (m === "mod" ? "Ctrl" : "Shift")), last].join(" + ");
}
