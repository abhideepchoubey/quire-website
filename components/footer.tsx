import Image from "next/image";
import Link from "next/link";
import { links } from "@/lib/links";

export function Footer() {
  return (
    <footer className="gutter bg-deep py-16 text-center text-mist [--focus:var(--color-marker)]">
      <Image src="/img/quire.svg" alt="" width={56} height={56} className="mx-auto mb-3.5" />
      <p className="mb-3.5 text-2xl font-semibold text-white">Free, and yours to keep.</p>
      <p className="[&_a]:inline-block [&_a]:px-3 [&_a]:py-2.5 [&_a]:underline [&_a]:underline-offset-3">
        <a href="#install">Install</a>
        <a href={links.releases}>All downloads</a>
        <a href={links.issues}>Report a problem</a>
        <Link href="/privacy">Privacy</Link>
      </p>
    </footer>
  );
}
