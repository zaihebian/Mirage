"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Handbag, List, X } from "@phosphor-icons/react";
import { useStore, cartCount } from "@/lib/store";

const LINKS = [
  { href: "/products", label: "Collection" },
  { href: "/orders", label: "Orders" },
  { href: "/report", label: "Report" },
  { href: "/profile", label: "Profile" },
];

export function Nav() {
  const pathname = usePathname();
  const cart = useStore((s) => s.cart);
  const [mounted, setMounted] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => setMounted(true), []);
  useEffect(() => setOpen(false), [pathname]);

  const count = mounted ? cartCount(cart) : 0;

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-ink/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between px-4 md:px-8">
        <Link
          href="/"
          className="font-serif text-2xl tracking-[0.28em] text-bone"
          aria-label="MIRAGE home"
        >
          MIRAGE
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Main">
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`text-sm transition-colors hover:text-bone ${
                pathname.startsWith(l.href) ? "text-bone" : "text-mist"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <Link
            href="/cart"
            className="relative flex items-center gap-2 text-sm text-mist transition-colors hover:text-bone"
            aria-label={`Cart, ${count} items`}
          >
            <Handbag size={22} weight="light" />
            {count > 0 && (
              <span className="price min-w-5 bg-bone px-1.5 py-0.5 text-center text-xs font-medium text-ink">
                {count}
              </span>
            )}
          </Link>
          <button
            className="text-mist transition-colors hover:text-bone md:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X size={22} weight="light" /> : <List size={22} weight="light" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-line md:hidden" aria-label="Mobile">
          <div className="flex flex-col px-4 py-2">
            {LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="border-b border-line py-3 text-sm text-mist last:border-b-0 hover:text-bone"
              >
                {l.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
