// The three pages of the document at the top of the site.
import type { ReactNode } from "react";

const H = ({ children }: { children: ReactNode }) => <h3 className="mt-4 mb-1 text-sm font-bold">{children}</h3>;

const Title = ({ children, note }: { children: ReactNode; note: string }) => (
  <>
    <h2 className="text-[clamp(19px,1.9vw,26px)] leading-tight font-bold tracking-[-0.02em]">{children}</h2>
    <p className="mt-1 mb-4 text-[13px] text-[#64777d]">{note}</p>
  </>
);

const Lit = ({ children }: { children: ReactNode }) => <mark className="bg-marker box-decoration-clone py-0.5 text-inherit">{children}</mark>;

const Boat = () => (
  <svg viewBox="0 0 660 230" role="img" aria-label="A red dinghy sailing across a bay" className="block w-full">
    <path fill="#bfe0ea" d="M0 0h660v230H0z" />
    <circle cx="520" cy="62" r="26" fill="#fff3c4" />
    <path fill="#8fbccb" d="M0 128 120 92l90 30 130-46 130 52 190-34v120H0z" />
    <path fill="#2f7f97" d="M0 150q55-10 110 0t110 0 110 0 110 0 110 0 110 0v80H0z" />
    <path fill="#fff" d="M292 40v116h-86q52-44 86-116z" />
    <path fill="#f6d8c9" d="M302 58q46 44 60 98h-60z" />
    <path fill="#a33b2b" d="M190 164h200q-14 30-44 34H228q-28-6-38-34z" />
    <path fill="#1f6379" d="M0 196q55-9 110 0t110 0 110 0 110 0 110 0 110 0v34H0z" />
  </svg>
);

const included = [
  ["Mainsail and jib", "1 set"],
  ["Oars with rowlocks", "2"],
  ["Life jackets, adult", "4"],
  ["Anchor with 20 m of line", "1"],
  ["Waterproof chart of the bay", "1"],
  ["Hand pump and bailer", "1"],
] as const;

export const SHEETS: { id: number; content: ReactNode }[] = [
  {
    id: 1,
    content: (
      <>
        <Title note="Tern Quay Boatyard, 14 June">Boat hire agreement</Title>
        <Boat />
        <H>1. The boat</H>
        <p>
          <Lit>
            The boatyard hires out the dinghy <b>Marjolaine</b> with her sails, oars,
          </Lit>{" "}
          anchor and four life jackets.
        </p>
        <H>2. The dates</H>
        <p>From nine in the morning on Friday 3 July until six in the evening on Sunday 5 July.</p>
        <H>3. The price</H>
        <p>340 euros, paid when this agreement is signed.</p>
      </>
    ),
  },
  {
    id: 2,
    content: (
      <>
        <Title note="Schedule A">What is included</Title>
        <ul>
          {included.map(([item, count]) => (
            <li key={item} className="flex justify-between gap-3 border-b border-[#d9e1e3] py-2">
              {item}
              <span>{count}</span>
            </li>
          ))}
        </ul>
        <H>Damage</H>
        <p>Ordinary wear is expected. Anything lost or broken is noted on return and taken from the deposit at cost.</p>
      </>
    ),
  },
  {
    id: 3,
    content: (
      <>
        <Title note="Signed at Tern Quay">Signatures</Title>
        <p>Both sides have read this agreement and its schedules, and keep a copy each.</p>
        <div className="mt-12 grid grid-cols-2 gap-5 text-[13px] text-[#64777d]">
          {[
            ["For the boatyard", ""],
            ["For the hirer", "Odile Marchetti"],
          ].map(([who, name]) => (
            <p key={who}>
              <span className="mb-1.5 block h-9 border-b-[1.5px] border-ink font-hand text-[clamp(17px,1.9vw,26px)]/9 whitespace-nowrap text-ink">{name}</span>
              {who}
            </p>
          ))}
        </div>
      </>
    ),
  },
];
