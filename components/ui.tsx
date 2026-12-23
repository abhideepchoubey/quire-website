import type { ComponentProps } from "react";

export function Heading(props: ComponentProps<"h2">) {
  return <h2 className="text-[clamp(32px,4vw,48px)] leading-[1.08] font-[640] tracking-[-0.025em] text-balance" {...props} />;
}

const looks = {
  marker: "bg-marker text-onmarker hover:bg-[#ffe27a]",
  green: "bg-green text-white hover:bg-[#095a43]",
};

export function ButtonLink({ look = "green", ...props }: ComponentProps<"a"> & { look?: keyof typeof looks }) {
  return <a className={`inline-flex min-h-[50px] items-center rounded-xl px-6 font-[660] ${looks[look]}`} {...props} />;
}
