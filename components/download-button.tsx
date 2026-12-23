"use client";

import { OS_NAMES, useOS } from "@/lib/os";
import { ButtonLink } from "./ui";

export function DownloadButton() {
  const os = useOS();
  return (
    <ButtonLink look="marker" href="#install">
      Download {os ? `for ${OS_NAMES[os]}` : "Quire"}
    </ButtonLink>
  );
}
