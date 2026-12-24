"use client";

import type { ReactNode } from "react";
import { commands, links } from "@/lib/links";
import { chooseOS, OS_NAMES, useChosenOS, useOS, type OS } from "@/lib/os";
import { Command } from "./command";
import { panelId, tabId, Tabs } from "./tabs";
import { ButtonLink, Heading } from "./ui";

const H = ({ children }: { children: ReactNode }) => <h3 className="mt-3 text-lg font-[660]">{children}</h3>;
const Steps = ({ children }: { children: ReactNode }) => <ol className="grid list-decimal gap-2 pl-[1.3em]">{children}</ol>;
const Note = ({ children }: { children: ReactNode }) => <p className="text-[15px] text-dim [&_a]:underline [&_a]:underline-offset-3">{children}</p>;

const PANELS: Record<OS, ReactNode> = {
  mac: (
    <>
      <ButtonLink href={links.mac}>Download for Mac</ButtonLink>
      <Steps>
        <li>Open the file and drag Quire to Applications.</li>
        <li>Open Quire once. macOS says it can’t check the app, because it isn’t registered with Apple. Close that message.</li>
        <li>
          In System Settings, under Privacy &amp; Security, choose <b>Open Anyway</b>. You only do this once.
        </li>
      </Steps>
      <H>Or in Terminal, without the warning</H>
      <Command>{commands.shell}</Command>
      <Note>macOS 13 or later, Apple silicon and Intel.</Note>
    </>
  ),
  windows: (
    <>
      <p>The quickest way is one line in PowerShell, which you can open from the Start menu:</p>
      <Command>{commands.powershell}</Command>
      <H>Or download it</H>
      <ButtonLink href={links.windows}>Download for Windows</ButtonLink>
      <Steps>
        <li>Open Quire-Setup.exe. It installs for you alone, so it doesn’t ask for an administrator.</li>
        <li>
          Windows may say it protected your PC, because the app isn’t signed by a paid certificate. Choose <b>More info</b>, then <b>Run anyway</b>.
        </li>
        <li>
          If the message says <b>Smart App Control</b>, Windows 11 won’t run Quire on that computer yet. It allows only apps it already knows or that carry a trusted signature.
        </li>
        <li>Open Quire from the Start menu.</li>
      </Steps>
      <Note>
        64-bit Windows 10 or 11. Rather not install anything? <a href={links.windowsZip}>Take the zip</a> and run it from any folder.
      </Note>
    </>
  ),
  linux: (
    <>
      <div className="flex flex-wrap gap-3">
        <ButtonLink href={links.deb}>Ubuntu, Debian, Mint</ButtonLink>
        <ButtonLink href={links.rpm}>Fedora</ButtonLink>
      </div>
      <Steps>
        <li>Open the file. Your software app shows Quire.</li>
        <li>
          Choose <b>Install</b> and enter your password.
        </li>
        <li>Quire is in your applications menu from then on.</li>
      </Steps>
      <H>Or in a terminal, on any Linux</H>
      <Command>{commands.shell}</Command>
      <Note>
        For ARM computers, take the <a href={links.debArm}>.deb</a> or the <a href={links.rpmArm}>.rpm</a>. The terminal command needs no password; without WebKitGTK, Quire then opens in a browser window.
      </Note>
    </>
  ),
};
const tabs = (Object.keys(PANELS) as OS[]).map((value) => ({ value, title: OS_NAMES[value] }));

export function Install() {
  const detected = useOS();
  const chosen = useChosenOS();
  const os = chosen ?? detected ?? "mac";
  return (
    <section id="install" className="gutter relative mx-auto grid max-w-[1376px] gap-x-[clamp(24px,5vw,80px)] gap-y-7 py-14 sm:py-24 lg:grid-cols-[1fr_2fr]">
      {tabs.map((t) => (
        <span key={t.value} id={t.value} className="absolute top-0" />
      ))}
      <Heading>Install</Heading>
      <div className="min-w-0">
        <Tabs id="install" label="Your system" tabs={tabs} value={os} onChange={chooseOS} />
        <div key={os} id={panelId("install")} role="tabpanel" aria-labelledby={tabId("install", os)} className="grid grid-cols-[minmax(0,1fr)] justify-items-start gap-4 pt-6">
          {PANELS[os]}
        </div>
      </div>
    </section>
  );
}
