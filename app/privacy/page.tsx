import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Heading } from "@/components/ui";
import { links } from "@/lib/links";

const title = "Privacy, Quire";
const description = "What Quire and its website do, and don’t do, with your information.";

export const metadata: Metadata = { title, description, alternates: { canonical: "/privacy" }, openGraph: { title, description, url: "/privacy" } };

const Part = ({ title, children }: { title: string; children: ReactNode }) => (
  <section>
    <h2 className="mb-2 text-xl font-[660]">{title}</h2>
    <div className="grid gap-3">{children}</div>
  </section>
);

export default function Privacy() {
  return (
    <>
      <header className="gutter bg-deep py-5 [--focus:var(--color-marker)]">
        <Link href="/" className="inline-flex items-center gap-2.5 py-2 text-xl font-[660] text-white">
          <Image src="/img/quire.svg" alt="" width={34} height={34} loading="eager" />
          Quire
        </Link>
      </header>
      <main className="gutter mx-auto grid max-w-[46em] gap-9 py-14 sm:py-20 [&_a]:underline [&_a]:underline-offset-3">
        <div>
          <Heading>Privacy</Heading>
          <p className="mt-4">Quire is made by Abhideep Choubey. The app doesn’t collect any information about you, and your documents stay on your computer. Last changed on 24 December 2026.</p>
        </div>
        <Part title="The app">
          <p>Quire has no account, no advertising and no usage tracking. It never uploads your documents, passwords or signatures.</p>
          <p>To work, it keeps some things on your computer: your settings, the list of files you opened recently, the signatures and digital IDs you save, and a copy of unsaved work in case it closes unexpectedly. Nobody else receives them.</p>
        </Part>
        <Part title="When the app uses the internet">
          <p>
            Only if you ask. If you sign with a digital ID and choose <b>Add a trusted time stamp</b>, Quire sends a fingerprint of the document to <a href="https://freetsa.org">freetsa.org</a>, which confirms the time. The fingerprint can’t be turned back into the document. As with any internet request, that service sees your internet address.
          </p>
          <p>Links that you click in a document open in your browser.</p>
          <p>Quire draws its window with a part of your operating system: WebView2 from Microsoft, WebKit from Apple, or WebKitGTK. Those follow your system’s own privacy settings.</p>
        </Part>
        <Part title="This website">
          <p>The website counts visits with Vercel Web Analytics: which page was opened, the site you came from, and your country, browser and type of device. It uses no cookies, and we can’t tell who you are.</p>
          <p>The downloads come from GitHub, and from the Microsoft Store if you choose it. Their own privacy policies apply there.</p>
        </Part>
        <Part title="Questions">
          <p>
            Ask on <a href={links.issues}>the Quire page on GitHub</a>. What you write there is public, so leave out anything private.
          </p>
        </Part>
      </main>
    </>
  );
}
