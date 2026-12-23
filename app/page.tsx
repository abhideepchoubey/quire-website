import { Features } from "@/components/features";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/hero";
import { Install } from "@/components/install";
import { Questions } from "@/components/questions";
import { Shortcuts } from "@/components/shortcuts";
import { Tour } from "@/components/tour";

export default function Home() {
  return (
    <>
      <Hero />
      <main>
        <section className="gutter mx-auto max-w-[1376px] py-14 sm:py-24">
          <p className="max-w-[24em] text-[clamp(25px,3.2vw,42px)] leading-tight font-[560] tracking-[-0.02em] text-pretty">
            Your documents never leave your computer. There is no account, no upload and no trial that runs out. Open a file, do what you came for, and save it.
          </p>
        </section>
        <Tour />
        <Features />
        <Shortcuts />
        <Install />
        <Questions />
      </main>
      <Footer />
    </>
  );
}
