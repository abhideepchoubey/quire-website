import type { ReactNode } from "react";
import { Heading } from "./ui";

const questions: [question: string, answer: ReactNode][] = [
  [
    "Are my files uploaded anywhere?",
    "No. Quire does its work on your computer. It goes online only when you follow a link in a document, or ask for a trusted time on a digital signature.",
  ],
  [
    "Can I change the text that is already in a PDF?",
    "Yes, one line at a time. Paragraphs don’t flow again around a longer sentence, and an unusual typeface may change slightly.",
  ],
  [
    "Will other people accept my digital signature?",
    "An ID you make in Quire proves the file hasn’t changed, but other readers show the signer as unverified until they trust it. For automatic trust, bring in an ID from a certificate authority.",
  ],
  [
    "Does it replace Adobe Acrobat?",
    "For everyday work, often. It doesn’t compare two documents, reply to comments or keep files in a cloud, and Word export keeps the text rather than the layout.",
  ],
  ["I forgot the password of a PDF. Can Quire open it?", "No. Quire removes a password only when you know it."],
  [
    "How do I remove Quire?",
    <>
      On Windows, from Settings, under Installed apps. On a Mac, move it to the Bin. On Linux, from your software app. If you used the one-line install on Mac or Linux, run it again with{" "}
      <code className="font-mono text-[15px]">-s -- --uninstall</code> after <code className="font-mono text-[15px]">sh</code>.
    </>,
  ],
];

export function Questions() {
  return (
    <section id="questions" className="gutter mx-auto grid max-w-[1376px] gap-x-[clamp(24px,5vw,80px)] gap-y-7 pb-14 sm:pb-24 lg:grid-cols-[1fr_2fr]">
      <Heading>Questions</Heading>
      <div className="border-b border-line">
        {questions.map(([question, answer]) => (
          <details key={question} className="group border-t border-line">
            <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-3 text-[19px]/snug font-[620] [&::-webkit-details-marker]:hidden">
              {question}
              <span aria-hidden className="mr-1.5 mb-1.5 size-[11px] shrink-0 rotate-45 border-r-[2.5px] border-b-[2.5px] border-green group-open:-mb-1.5 group-open:rotate-225" />
            </summary>
            <p className="max-w-[42em] pr-10 pb-6 text-dim">{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
