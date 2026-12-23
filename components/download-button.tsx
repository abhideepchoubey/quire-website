"use client";

import { links } from "@/lib/links";
import { chooseOS, useOS } from "@/lib/os";
import { ButtonLink } from "./ui";

const FILES = { mac: links.mac, windows: links.windows, linux: null };

// Starts the download and shows what to do with it. Linux has a choice to make
// first, and a phone has nothing to download, so those go to the instructions.
export function DownloadButton() {
  const os = useOS();
  const file = os && FILES[os];
  function showSteps() {
    if (!os || !file) return;
    chooseOS(os);
    document.getElementById("install")?.scrollIntoView();
  }
  return (
    <ButtonLink look="marker" href={file ?? (os ? `#${os}` : "#install")} onClick={showSteps}>
      Download for&nbsp;
      <span className="hidden in-data-[os=mac]:inline">Mac</span>
      <span className="hidden in-data-[os=windows]:inline">Windows</span>
      <span className="hidden in-data-[os=linux]:inline">Linux</span>
      <span className="in-data-os:hidden">your computer</span>
      <svg aria-hidden viewBox="0 0 20 20" className="ml-2.5 size-[18px] fill-none stroke-current stroke-2 [stroke-linecap:round] [stroke-linejoin:round]">
        <path d="M10 3v9m-4-4 4 4 4-4M4 16.5h12" />
      </svg>
    </ButtonLink>
  );
}
