import { Heading } from "./ui";

const features = [
  ["Forms", "Fill them in, or add text fields, checkboxes and dropdowns of your own."],
  ["Scans you can search", "Text recognition adds words behind the picture. It uses Tesseract, a free add-on."],
  ["Word, pictures, text", "Export the whole document or only the pages you need."],
  ["Combine and split", "Join PDFs and photos into one file, or cut one into several."],
  ["Digital IDs", "Sign with a certificate, and see whether a signed file was changed afterwards."],
  ["Redaction that removes", "The words under the black box are taken out of the file, not covered up."],
] as const;

export function Features() {
  return (
    <section className="gutter mx-auto max-w-[1376px] pb-14 sm:pb-24">
      <Heading>Also in the box</Heading>
      <dl className="mt-9 grid gap-x-[clamp(24px,4vw,64px)] gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
        {features.map(([name, text]) => (
          <div key={name}>
            <dt className="mb-1 text-[19px] font-[660]">{name}</dt>
            <dd className="text-dim">{text}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
