"use client";

import { useState, type ReactNode } from "react";
import { commands, links } from "@/lib/links";
import { OS_NAMES, useOS, type OS } from "@/lib/os";
import { Command } from "./command";
import { panelId, tabId, Tabs } from "./tabs";
import { ButtonLink, Heading } from "./ui";

const H = ({ children }: { children: ReactNode }) => <h3 className="mt-3 text-lg font-[660]">{children}</h3>;
const Steps = ({ children }: { children: ReactNode }) => <ol className="grid list-decimal gap-2 pl-[1.3em]">{children}</ol>;
const Note = ({ children }: { children: ReactNode }) => <p className="text-[15px] text-dim [&_a]:underline [&_a]:underline-offset-3">{children}</p>;

const PANELS: Record<OS, ReactNode> = {
  mac: (
    <>
      <p>The quickest way is one line in Terminal:</p>
      <Command>{commands.shell}</Command>
      <H>Or download it</H>
      <ButtonLink href={links.mac}>Download for Mac</ButtonLink>
      <Steps>
        <li>Open the file and drag Quire to Applications.</li>
        <li>Open Quire once. macOS says it can’t check the app, because it isn’t registered with Apple. Close that message.</li>
        <li>
          In System Settings, under Privacy &amp; Security, choose <b>Open Anyway</b>. You only do this once.
        </li>
      </Steps>
      <Note>macOS 13 or later, Apple silicon and Intel.</Note>
    </>
  ),
  windows: (
    <>
      <ButtonLink href={links.windows}>Download for Windows</ButtonLink>
      <Steps>
        <li>Open the file. It installs for you alone, so it doesn’t ask for an administrator.</li>
        <li>
          Windows may say it protected your PC, because the app isn’t signed by a paid certificate. Choose <b>More info</b>, then <b>Run anyway</b>.
        </li>
        <li>Quire is in the Start menu from then on.</li>
      </Steps>
      <H>Or in PowerShell</H>
      <Command>{commands.powershell}</Command>
      <Note>
        64-bit Windows 10 or 11. Rather not install anything? <a href={links.windowsZip}>Take the zip</a> and run it from any folder.
      </Note>
    </>
  ),
  linux: (
    <>
      <p>One line in a terminal. It needs no root, and adds Quire to your applications menu.</p>
      <Command>{commands.shell}</Command>
      <H>Or download it</H>
      <ButtonLink href={links.linux}>Download for Linux</ButtonLink>
      <a href={links.linuxArm} className="underline underline-offset-3">
        For ARM computers
      </a>
      <Note>Ubuntu, Debian, Fedora, Arch and most others. Without WebKitGTK, Quire opens in a browser window.</Note>
    </>
  ),
};
const tabs = (Object.keys(PANELS) as OS[]).map((value) => ({ value, title: OS_NAMES[value] }));

export function Install() {
  const detected = useOS();
  const [picked, setPicked] = useState<OS | null>(null);
  const os = picked ?? detected ?? "mac";
  return (
    <section id="install" className="gutter mx-auto grid max-w-[1376px] gap-x-[clamp(24px,5vw,80px)] gap-y-7 py-14 sm:py-24 lg:grid-cols-[1fr_2fr]">
      <Heading>Install</Heading>
      <div className="min-w-0">
        <Tabs id="install" label="Your system" tabs={tabs} value={os} onChange={setPicked} />
        <div key={os} id={panelId("install")} role="tabpanel" aria-labelledby={tabId("install", os)} className="grid grid-cols-[minmax(0,1fr)] justify-items-start gap-4 pt-6">
          {PANELS[os]}
        </div>
      </div>
    </section>
  );
}
