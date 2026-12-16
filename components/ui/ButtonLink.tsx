import Link from "next/link";
import type { ComponentProps } from "react";

export function ButtonLink({ className = "", ...props }: ComponentProps<typeof Link>) {
  return <Link className={`inline-flex items-center justify-center rounded-pill bg-peachy-pink px-6 py-3 text-white shadow-button transition-colors hover:bg-ink ${className}`} {...props} />;
}
