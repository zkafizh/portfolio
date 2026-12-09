"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentProps } from "react";

export function NavLink({ href, ...props }: ComponentProps<typeof Link>) {
  const pathname = usePathname();
  const current =
    typeof href === "string" &&
    (pathname === href || (href !== "/" && pathname?.startsWith(`${href}/`)));
  return <Link href={href} aria-current={current ? "page" : undefined} {...props} />;
}
