"use client";

import Image from "next/image";
import { useState } from "react";
import { panelId, tabId, Tabs } from "./tabs";
import { Heading } from "./ui";

const STOPS = {
  comment: {
    title: "Comment",
    text: "Highlight, underline and strike through. Write with a pen, pencil or marker, leave a note, or stamp it. Other PDF readers show it all.",
    alt: "Quire with a highlighted paragraph, a pen circle and an Approved stamp",
  },
  edit: {
    title: "Edit",
    text: "Click a line of text to change it, or move and replace a picture. Crop, add links, number the pages, or put a watermark on all of them at once.",
    alt: "Quire with a large Draft watermark across every page",
  },
  pages: {
    title: "Pages",
    text: "See the whole document at a glance. Delete the pages you don’t need, turn the ones that came out sideways, and drag the rest into order.",
    alt: "Quire showing five pages in a grid, two of them selected",
  },
  sign: {
    title: "Sign",
    text: "Draw your signature, type it, or use a photo of it. Quire remembers it for next time. For a contract, add a digital ID that shows if anything changes later.",
    alt: "Quire with a handwritten signature on the line for the hirer",
  },
  protect: {
    title: "Protect",
    text: "Lock a document with a password, or take one off. Choose whether others may print or copy it, and black out what they shouldn’t see.",
    alt: "Quire asking for a password to lock the document",
  },
};
type Stop = keyof typeof STOPS;
const tabs = (Object.keys(STOPS) as Stop[]).map((value) => ({ value, title: STOPS[value].title }));

export function Tour() {
  const [stop, setStop] = useState<Stop>("comment");
  return (
    <section id="tour" className="gutter mx-auto max-w-[1376px] pb-14 sm:pb-24">
      <Heading>A walk through it</Heading>
      <div className="mt-6 mb-5">
        <Tabs id="tour" label="Tour" tabs={tabs} value={stop} onChange={setStop} />
      </div>
      <div id={panelId("tour")} role="tabpanel" aria-labelledby={tabId("tour", stop)}>
        <p className="mb-6 min-h-[8em] max-w-[41em] text-[19px] min-[420px]:min-h-[6.3em] sm:min-h-[3.3em]">{STOPS[stop].text}</p>
        <Image
          src={`/img/desk/${stop}.webp`}
          alt={STOPS[stop].alt}
          width={2000}
          height={1250}
          className="h-auto w-full rounded-[14px] border border-line shadow-[0_24px_60px_#14231e2b]"
        />
      </div>
    </section>
  );
}
