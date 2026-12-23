import Image from "next/image";
import { links } from "@/lib/links";
import { OS_NAMES } from "@/lib/os-names";
import { Demo } from "./demo";
import { DownloadButton } from "./download-button";

const nav = [
  ["#tour", "Tour"],
  ["#keys", "Keys"],
  ["#install", "Install"],
  ["#questions", "Questions"],
  [links.issues, "Help"],
] as const;

export function Hero() {
  return (
    <header id="top" className="overflow-hidden bg-deep text-[#eef6f2] [--focus:var(--color-marker)]">
      <nav aria-label="Main" className="gutter flex items-center gap-4 py-5 sm:gap-7">
        <a href="#top" className="mr-auto flex items-center gap-2.5 py-2 text-xl font-[660] text-white">
          <Image src="/img/quire.svg" alt="" width={34} height={34} loading="eager" />
          Quire
        </a>
        {nav.map(([href, name]) => (
          <a key={href} href={href} className={`py-2 text-base text-mist hover:text-white ${name === "Install" || name === "Help" ? "" : "max-sm:hidden"}`}>
            {name}
          </a>
        ))}
      </nav>
      <div className="gutter pt-[clamp(36px,6vw,76px)] pb-[clamp(32px,4vw,52px)] text-center">
        <h1 className="text-[clamp(40px,6.6vw,88px)] leading-none font-[640] tracking-[-0.04em] text-balance">Put your mark on any PDF.</h1>
        <p className="mx-auto mt-5 max-w-[33em] text-[clamp(18px,1.6vw,21px)] text-balance text-mist">
          A free PDF editor that signs, edits and locks your documents, on Mac, Windows and Linux.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3.5">
          <DownloadButton />
          <a href="#tour" className="py-2.5 underline underline-offset-3">
            Take the tour
          </a>
        </div>
        <ul aria-label="Get the app" className="mt-5 flex flex-wrap justify-center gap-x-2 text-base text-mist">
          {Object.entries(OS_NAMES).map(([os, name]) => (
            <li key={os}>
              <a href={`#${os}`} className="inline-block px-2.5 py-2 underline underline-offset-3 hover:text-white">
                {name} app
              </a>
            </li>
          ))}
        </ul>
      </div>
      <Demo />
    </header>
  );
}
