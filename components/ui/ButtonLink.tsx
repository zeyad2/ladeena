import Link from "next/link";
import type { ComponentProps } from "react";

const tones = {
  pink: "bg-peachy-pink px-6 py-3 hover:bg-ink",
  dark: "bg-black px-6 py-3 text-t2 hover:bg-[#353535] md:text-t3",
  compact: "bg-black px-6 py-3 text-t2 hover:bg-[#353535] md:text-t4 md:[font-family:Arial,sans-serif]",
};

export function ButtonLink({ className = "", tone = "pink", ...props }: ComponentProps<typeof Link> & { tone?: keyof typeof tones }) {
  return <Link className={`inline-flex shrink-0 items-center justify-center whitespace-nowrap rounded-pill text-white shadow-button transition-colors ${tones[tone]} ${className}`} {...props} />;
}
